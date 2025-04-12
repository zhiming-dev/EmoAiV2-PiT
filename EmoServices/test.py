import cv2
import os
import json
import numpy as np
import torchvision
import torch
from PIL import Image
from torchvision import transforms


from EmoAiResNet50 import CustomResNet50, MaskGenerator, visualizers


def process_image(input_image, canvas_size, i, mask_type, noise_type, noise_intensity, mask=None, save=False):

    image_size = (canvas_size['width'], canvas_size['height'])

    # resize original image for efficient processing
    # save original image load
    input_image_resized = cv2.resize(input_image, image_size, interpolation = cv2.INTER_LINEAR)

    if(noise_type != 'no_mask'):
        if noise_type == 'random':
            masked_image = apply_noisy_mask(input_image_resized, mask, noise_intensity, save=True)
        elif noise_type == 'bilateral':
            masked_image = apply_bilateral_filter(input_image_resized, mask, noise_intensity, save=True)
        elif noise_type == 'local_enhancement':
            masked_image = apply_local_enhancement_filter(input_image_resized, mask, noise_intensity, save=True)
        else:
            masked_image = apply_gaussian_mask(input_image_resized, mask, noise_intensity, save=True)
    
    target_input_image = masked_image if noise_type != 'no_mask' else input_image

    resnet50 = CustomResNet50.ResNet50()
    resnet50_model = resnet50.resnet50
    visualizer = visualizers.Visualizer(resnet50_model, 4)
    
    pred = resnet50.run_model(target_input_image)

    _, gradcam_image = visualizer.calc_gradcam(target_input_image)
    ggc_image = visualizers.Visualizer(resnet50_model, 4).calc_guided_gradcam(target_input_image, [0])
    
    if save:
        cv2.imwrite("./outputs/" + str(i) + "/masked_image_" + str(i) + '_' + mask_type + "_" + noise_type + "_noise" + "_intensity_" + str(noise_intensity) + ".png", target_input_image)
        cv2.imwrite("./outputs/" + str(i) + "/gradcam_image_" + str(i) + "_output_" + mask_type + "_" + noise_type + "_noise" + "_intensity_" + str(noise_intensity) + ".png", gradcam_image)
        cv2.imwrite("./outputs/" + str(i) + "/ggc_image_" + str(i) + "_output_" + mask_type + "_" + noise_type + "_noise" + "_intensity_" + str(noise_intensity) + ".png", ggc_image)

    return pred




def apply_noisy_mask(original_image, mask, noise_intensity=100, noise_density=0.02, save=False, size=(470, 353)):
    intensity = (noise_intensity / 100) * 255

    # Create a noise layer, but only add noise sparsely where the mask is not white
    noise = np.random.choice([0, intensity], size=(size[1], size[0], 3), 
                                p=[1-noise_density, noise_density]).astype(np.uint8)
    
    # Create an overlay where the noise will only show up on non-masked areas (mask is black)
    # Noise should only apply where the mask is black
    noise_mask = mask == 0
    noise_overlay = np.zeros_like(original_image)
    noise_overlay[noise_mask] = noise[noise_mask]

    # Combine the original image with the noise overlay
    combined_image = cv2.add(original_image, noise_overlay)

    if save:
        cv2.imwrite("./sample_outputs/noisy_output.png", cv2.cvtColor(combined_image, cv2.COLOR_RGB2BGR))

    return combined_image


def apply_gaussian_mask(original_image, mask, blur_intensity=25, save=False):
    blur_radius = int((blur_intensity / 100) * 25)

    # Apply Gaussian blur to the entire image
    blurred_image = cv2.GaussianBlur(original_image, (2*blur_radius + 1, 2*blur_radius + 1), blur_radius)

    # Ensure mask is single-channel for comparison
    if mask.ndim == 3 and mask.shape[2] == 3:
        mask = cv2.cvtColor(mask, cv2.COLOR_BGR2GRAY)

    # Ensure mask and images are the same dimensions
    mask = cv2.resize(mask, (original_image.shape[1], original_image.shape[0]), interpolation=cv2.INTER_NEAREST)

    # Use mask to blend the blurred and original image
    combined_image = np.where(mask[:, :, None] == 255, original_image, blurred_image)

    if save:
        cv2.imwrite("./sample_outputs/blurred_output.png", cv2.cvtColor(combined_image, cv2.COLOR_RGB2BGR))

    return combined_image



def apply_bilateral_filter(original_image, mask, blur_intensity=25, save=False):
    # Determine the diameter of the pixel neighborhood
    d = 9  # Fixed value or you can set it based on blur_intensity, e.g., int((blur_intensity / 100) * 9)
    sigmaColor = blur_intensity * 2
    sigmaSpace = blur_intensity * 2

    # Apply bilateral filter to the entire image
    bilateral_image = cv2.bilateralFilter(original_image, d, sigmaColor, sigmaSpace)


    if mask.ndim == 3 and mask.shape[2] == 3:
        mask = cv2.cvtColor(mask, cv2.COLOR_BGR2GRAY)

    # Ensure mask and images are the same dimensions
    mask = cv2.resize(mask, (original_image.shape[1], original_image.shape[0]), interpolation=cv2.INTER_NEAREST)

    # Expand mask to cover all color channels
    # Where mask is white, revert to original image
    combined_image = np.where(np.repeat(mask[:, :, np.newaxis], 3, axis=2) == 255, original_image, bilateral_image)

    if save:
        cv2.imwrite("./sample_outputs/bilateral_output.png", cv2.cvtColor(combined_image, cv2.COLOR_RGB2BGR))

    return combined_image


def apply_local_enhancement_filter(original_image, mask, noise_intensity=49, save=False):
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    epsilon = ((999.999 / 2500) * (noise_intensity - 50)**2 + 0.001) / 70

    print("epsilon", epsilon)
    mask_pil = Image.fromarray(mask)  # Convert numpy array mask to PIL Image

    # Transform the mask to the same size as the input image tensor
    mask_resized_pil = mask_pil.resize((224, 224))  # Resize to match the size used in image_tensor
    mask_tensor = transforms.ToTensor()(mask_resized_pil).unsqueeze(0)  # Convert to tensor and add batch dimension

    # Initialize and load the pretrained model
    resnet50 = torchvision.models.resnet50(weights=None)
    checkpoint = torch.load("./EmoAiResNet50/EmoResNet50-best.pth.tar", map_location=torch.device(device))
    resnet50.load_state_dict(checkpoint['state_dict'])

    # Image preprocessing
    transform = transforms.Compose([
        transforms.Resize((224, 224)),  # Resize image to 224x224
        transforms.ToTensor(),
    ])

    original_image = cv2.cvtColor(original_image, cv2.COLOR_BGR2RGB)
    original_image_pil = Image.fromarray(original_image)

    image_tensor = transform(original_image_pil).unsqueeze(0).to(device)

    # Forward pass
    image_tensor.requires_grad = True
    resnet50.eval()
    logit = resnet50(image_tensor)
    _, predictions = logit.max(1)
    label = predictions.item()

    # Backward pass
    label_tensor = torch.tensor([label], device=device)
    loss = torch.nn.functional.cross_entropy(logit, label_tensor)
    resnet50.zero_grad()
    loss.backward()

    # Apply mask
    gradient = image_tensor.grad.data
    mask_tensor = mask_tensor.expand_as(gradient)  # Ensure dimensions match

    masked_gradient = gradient * mask_tensor

    # Create the fooling image
    sign_data = masked_gradient.sign()
    local_enhancement = image_tensor + epsilon * sign_data        

    local_enhancement = torch.clamp(local_enhancement, 0, 1)
    local_enhancement_pil = transforms.ToPILImage()(local_enhancement.squeeze(0))

    if save:
        local_enhancement_pil.save('./local_enhancement.jpg')

    local_enhancement_np = np.array(local_enhancement_pil)  # Convert PIL Image to NumPy array
    local_enhancement_np = cv2.cvtColor(local_enhancement_np, cv2.COLOR_BGR2RGB)


    return local_enhancement_np



images_default_path = "/Users/zhimingdai/Downloads/EmoAI/EmoServices/EmoImages/images/"
masks_default_path = "/Users/zhimingdai/Downloads/EmoAI/EmoServices/EmoImages/masks/"

modes = ['local_enhancement']
# ['bilateral', 'no_mask', 'gaussian', 'random', 'local_enhancement']
mask_types = ['face', 'feature']
canvas_size = {'width': 470, 'height': 353}

pred_object = []

for noise_type in modes:
    for i in range(1, 11):
        print("processing image " + str(i) + ", with " + noise_type)

        image_path = images_default_path + str(i) + '.jpg'

        image = cv2.imread(image_path)
        if image is None:
            print(f"Failed to read the image from '{image_path}'.")
            continue
        
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        for mask_type in mask_types:
            mask_path = masks_default_path + str(i) + "_" + mask_type + ".png"
            mask = cv2.imread(mask_path)

            if mask is None:
                print(f"Failed to read the mask from '{mask_path}'.")
                continue


            for noise_intensity in range(1, 102, 10):
                # print("processing image: " + str(i) + ", mask: " + mask_type + ", ")

                pred = process_image(image, canvas_size, i, mask_type, noise_type, noise_intensity, mask, save=True)
                
                pred_object.append({
                    'image_number': i,
                    'noise_intensity': noise_intensity,
                    'mask_type': mask_type,
                    'noise_type': noise_type,
                    'pred': pred
                })

print("pred_object_local_enhancement", pred_object)

output_json_path = "./outputs/pred_results_local_enhancement.json"
with open(output_json_path, 'w') as f:
    json.dump(pred_object, f, indent=4)

print(f"Predictions saved to {output_json_path}")
