import cv2
import torch
import numpy as np
import torch.nn.functional as F
from torchvision import transforms
import torchvision.models as models
from torch.autograd import Function as TorchFunc


class GradCAM():
  def __init__(self, model_object, layer_idx):
    """
    Args:
        model_object: model object that we apply Grad-CAM with
        layer_idx: index of the layer which we get activation maps when using VGG16

    """
    self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    self.model = model_object

    self.gradients = dict()
    self.activations = dict()

    # backward hook for gradient
    def backward_hook(module, grad_input, grad_output):
      self.gradients['value'] = grad_output[0]
      return None

    # forward hook for activation map
    def forward_hook(module, input, output):
      self.activations['value'] = output
      return None
    
    layer_name = f"layer{layer_idx}"
    target_layer = getattr(self.model, layer_name)

    # register hooks
    target_layer.register_forward_hook(forward_hook)
    target_layer.register_full_backward_hook(backward_hook)


  def calculate(self, input):
    """
    Args:
        input: input image with shape of (1, 3, H, W)

    Return:
        saliency_map: saliency map of the same spatial dimension with input
        logit: model output
    """
    input = input.to(self.device)
    self.model.to(self.device)
    
    self.model.eval()
    b, c, h, w = input.size()

    # model output
    logit = self.model(input)

    # predicting class
    _, index = torch.max(logit, 1)
    y_c = logit[:, index]
    self.model.zero_grad()
    y_c.backward()

    # get activation maps and gradients
    gradients = self.gradients['value']
    activations = self.activations['value']

    # calculate alpha (step1)
    alpha = gradients.mean(dim=(2, 3), keepdim=True)

    # calculate Grad-CAM result using rectified weighted linear combination of feature activation maps (step2)
    
    # weighted activation, then apply ReLu
    weighted_activation = alpha * activations
    saliency_map = torch.relu(weighted_activation.sum(dim=1, keepdim=True))
    # saliency_map =

    saliency_map = F.interpolate(saliency_map, size=(h, w), mode='bilinear', align_corners=False)
    saliency_map_min, saliency_map_max = saliency_map.min(), saliency_map.max()
    saliency_map = (saliency_map - saliency_map_min).div(saliency_map_max - saliency_map_min).data

    return saliency_map, logit
  
  # def visualize_cam(self, mask, img, is_broswer=True):
  #   heatmap = cv2.applyColorMap(np.uint8(255 * mask), cv2.COLORMAP_JET)
  #   heatmap = heatmap.astype('float64') / 255
  #   heatmap = heatmap[:, :, [2, 1, 0]]

  #   result = heatmap + np.asarray(img).astype('float64') / 255
  #   result = result.astype('float64') / np.amax(result)

  #   if is_broswer:
  #     # convert masked result to browser compatible format
  #     result = np.clip(result, 0, 1)
  #     result = (result * 255).astype(np.uint8)
  #     result = cv2.cvtColor(result, cv2.COLOR_BGR2RGB)

  #   return heatmap, result
  
  # def visualize_cam(self, mask, img, is_browser=True):
  #     gamma = 1
  #     blur_intensity = np.power(1 - mask, gamma)

  #     if len(blur_intensity.shape) == 2:
  #         blur_intensity = blur_intensity[:, :, np.newaxis]

  #     img_normalized = img.astype(np.float32) / 255.0

  #     # blurred_img = cv2.fastNlMeansDenoisingColored((img_normalized * 255).astype(np.uint8), None, 10, 10, 7, 21)
  #     blurred_img = cv2.bilateralFilter(img_normalized, 15, 75, 75)

  #     result = blur_intensity * blurred_img + (1 - blur_intensity) * img_normalized

  #     if is_browser:
  #         result = np.clip(result, 0, 1)
  #         result = (result * 255).astype(np.uint8)

  #         blurred_img = np.clip(blurred_img, 0, 1)
  #         blurred_img = (blurred_img * 255).astype(np.uint8)
  #         blurred_img = cv2.cvtColor(blurred_img, cv2.COLOR_BGR2RGB)
  #         result = cv2.cvtColor(result, cv2.COLOR_BGR2RGB)

  #     return blurred_img, result

  def visualize_cam(self, mask, img, is_browser=True):
    gamma = 0.8
    alpha=0.8
    blur_intensity = np.power(1 - mask, gamma)

    if len(blur_intensity.shape) == 2:
        blur_intensity = blur_intensity[:, :, np.newaxis]

    img_normalized = img.astype(np.float32) / 255.0

    # 使用高斯模糊
    blurred_img = cv2.GaussianBlur(img_normalized, (31, 31), 0)

    # 计算最终的混合结果（图像与模糊图像混合）
    result = blur_intensity * blurred_img + (1 - blur_intensity) * img_normalized

    # 进行色彩饱和度的调整
    if is_browser:
        result = np.clip(result, 0, 1)
        result = (result * 255).astype(np.uint8)
        #改变亮度
        # 对模糊后的图像进行亮度调整
        result_hsv = cv2.cvtColor(result, cv2.COLOR_BGR2HSV).astype(np.float32) / 255.0

        # 根据模糊强度调整亮度（V通道），越模糊亮度越低
        result_hsv[:, :, 2] = result_hsv[:, :, 2] * (1 -alpha* blur_intensity[:, :, 0])

        # 将调整后的结果从 HSV 转换回 RGB
        result_hsv = np.clip(result_hsv, 0, 1)
        final_result = (result_hsv * 255).astype(np.uint8)
        result = cv2.cvtColor(final_result, cv2.COLOR_HSV2RGB)

        # 对 blurred_img 进行处理，确保返回 RGB 格式
        blurred_img = np.clip(blurred_img, 0, 1)
        blurred_img = (blurred_img * 255).astype(np.uint8)
        blurred_img = cv2.cvtColor(blurred_img, cv2.COLOR_BGR2RGB)


        #改变饱和度
        # blurred_img = np.clip(blurred_img, 0, 1)
        # blurred_img = (blurred_img * 255).astype(np.uint8)
        
        # # 这里进行 BGR 到 RGB 的转换
        # blurred_img = cv2.cvtColor(blurred_img, cv2.COLOR_BGR2RGB)
        # result = cv2.cvtColor(result, cv2.COLOR_BGR2RGB)
        
        # # 转换到 HSV 颜色空间
        # hsv_result = cv2.cvtColor(result, cv2.COLOR_RGB2HSV).astype(np.float32) / 255.0

        # # 根据模糊强度调整饱和度（S通道），越模糊饱和度越低
        # hsv_result[:, :, 1] = hsv_result[:, :, 1] * (1 - blur_intensity[:, :, 0])

        # # 将结果转换回 RGB 空间
        # hsv_result = np.clip(hsv_result, 0, 1)
        # hsv_result = (hsv_result * 255).astype(np.uint8)
        # result = cv2.cvtColor(hsv_result, cv2.COLOR_HSV2RGB)

    return blurred_img, result
  

  def __call__(self, input):
    return self.calculate(input)
  


class CustomReLU(TorchFunc):
    """
    Define the custom change to the standard ReLU function necessary to perform guided backpropagation.
    We have already implemented the forward pass for you, as this is the same as a normal ReLU function.
    """

    @staticmethod
    def forward(self, x):
        output = torch.addcmul(torch.zeros(x.size()), x, (x > 0).type_as(x))
        self.save_for_backward(x, output)
        return output

    @staticmethod
    def backward(self, dout):
        ##############################################################################
        # TODO: Implement this function. Perform a backwards pass as described in    #
        # the guided backprop paper (there is also a brief description at the top   #
        # of this page).                                                             #
        # Note: torch.addcmul might be useful, and you can access the input/output  #
        # from the forward pass with self.saved_tensors.
        # input:
        #   dout is the upstream gradient
        # output:
        #   return downstream gradient
        ##############################################################################
        
        # accessing the input/output from the forward pass with self.saved_tensors
        x, _ = self.saved_tensors

        # mask out the values for which at least one of these values is negative
        # with upstream gradient
        mask = (dout > 0) * (x > 0)
        return mask.type_as(dout) * dout


class GuidedBackprop():
  def __init__(self):
    self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

  def recursive_relu_apply(self, module):
    # Recursively apply to all children
    for child_name, child in module.named_children():
        if isinstance(child, torch.nn.ReLU):
            module._modules[child_name] = CustomReLU.apply
        else:
            self.recursive_relu_apply(child)

  def guided_backprop(self, X_tensor, y_tensor, gc_model):
      """
      Compute a guided backprop visualization using gc_model for images X_tensor and 
      labels y_tensor.

      Input:
      - X_tensor: Input images; Tensor of shape (N, 3, H, W)
      - y: Labels for X; LongTensor of shape (N,)
      - model: A pretrained CNN that will be used to compute the guided backprop.

      Returns:
      - guided backprop: A numpy of shape (N, H, W, 3) giving the guided backprop for 
      the input images.
      """

      
      gc_model.to(self.device)

      self.recursive_relu_apply(gc_model)
  
      X_tensor.requires_grad_()
      output = gc_model(X_tensor)

      # create one hot output as gradients
      one_hot_output = torch.zeros_like(output)

      # Get the batch size from the input tensor
      batch_size = X_tensor.shape[0]
      one_hot_output[range(batch_size), y_tensor] = 1

      output.backward(gradient=one_hot_output)
      
      gradients = X_tensor.grad.data.cpu().numpy()

      return gradients
  

class Visualizer():
  def __init__(self, model, layer_idx):
    self.model = model
    self.target_layer = layer_idx
    self.label_map = ['angry', 'disgust', 'fear', 'happy', 'sad', 'surprise', 'neutral']
    self.transform = transforms.Compose([
                        transforms.ToPILImage(),
                        transforms.Resize((224, 224)),  # Assuming 224x224 is the input size for your model
                        transforms.ToTensor(),
                        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
                    ])
    self.gradcam_resnet = GradCAM(self.model, self.target_layer)
    
  def rescale(self, x):
    low, high = x.min(), x.max()  # Note the parentheses to actually call the methods
    x_rescaled = (x - low) / (high - low)
    return x_rescaled


  def calc_gradcam(self, input_image):
    image_rgb = cv2.cvtColor(input_image, cv2.COLOR_BGR2RGB)
    # Add batch dimension
    image_tensor = self.transform(image_rgb).unsqueeze(0)
    mask_gradcam, logit = self.gradcam_resnet(image_tensor)

    # Prediction handling
    # output = F.softmax(logit, dim=1)
    # pred_class_idx = output.argmax(dim=1)
    # pred_class = self.label_map[pred_class_idx.item()]

    mask_gradcam_resized = F.interpolate(mask_gradcam, input_image.shape[:2], mode='bilinear', align_corners=False)
    heatmap, result = self.gradcam_resnet.visualize_cam(mask_gradcam_resized[0, 0].cpu().numpy(), image_rgb)

    return heatmap, result
  
  def calc_guided_gradcam(self, input_image, predicted_class):
    # Convert Image to image tensor
    image_rgb = cv2.cvtColor(input_image, cv2.COLOR_BGR2RGB)
    # Add batch dimension
    image_tensor = self.transform(image_rgb).unsqueeze(0)
    
    # Calculating GradCAM
    mask_gradcam, logit = self.gradcam_resnet(image_tensor)
    mask_gradcam_resized = F.interpolate(mask_gradcam, input_image.shape[:2], mode='bilinear', align_corners=False)
    _, gradcam_result = self.gradcam_resnet.visualize_cam(mask_gradcam_resized[0, 0].cpu().numpy(), image_rgb, False)
    gradcam_resized = cv2.resize(gradcam_result, (224, 224)) / 255.0

    # Calculating Guided BackProp
    y_tensor = torch.LongTensor(predicted_class)
    gbp_result = GuidedBackprop().guided_backprop(image_tensor, y_tensor, self.model)
    # Remove batch dimension (index 0) and transpose to make it (224, 224, 3)
    gbp_val = gbp_result[0].transpose(1, 2, 0)

    # Calculating Guided GradCAM
    ggc = gradcam_resized * gbp_val
    ggc = self.rescale(ggc)

    # convert masked result to browser compatible format
    ggc = np.clip(ggc, 0, 1)
    ggc = (ggc * 255).astype(np.uint8)
    ggc = cv2.cvtColor(ggc, cv2.COLOR_BGR2RGB)
    # # Convert to grayscale if not already
    # if len(ggc.shape) == 3 and ggc.shape[2] == 3:  # Check for 3 channels
    #     gray_ggc = cv2.cvtColor(ggc, cv2.COLOR_BGR2GRAY)
    # else:
    #     gray_ggc = ggc

    # # Normalize grayscale image to increase contrast
    # normalized_ggc = cv2.normalize(gray_ggc, None, 0, 255, cv2.NORM_MINMAX)

    # # Apply a color map for enhanced contrast (e.g., JET color map)
    # colored_ggc = cv2.applyColorMap(normalized_ggc, cv2.COLORMAP_JET)

    # # Convert the color map to highlight regions in white, others in black and gray
    # # Set a threshold to make the high-importance regions more prominent
    # _, mask = cv2.threshold(normalized_ggc, 127, 255, cv2.THRESH_BINARY)
    # ggc[mask == 255] = [255, 255, 255]  # Set highlighted areas to white
    # ggc[mask == 0] = [0, 0, 0]   
    return ggc



    





