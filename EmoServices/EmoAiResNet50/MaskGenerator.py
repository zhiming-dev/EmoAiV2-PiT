import cv2
import numpy as np
import torch
from torchvision import transforms
from torchvision.transforms.functional import to_tensor, resize
import torchvision
from PIL import Image

import matplotlib.pyplot as plt


class MaskGenerator:
    def __init__(self):
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        pass

    def generate_mask(self, coordinates, size, save=False):
        (width, height) = size
        # Create a black mask (0's mean black in grayscale)
        mask = np.zeros((height, width), dtype=np.uint8)

        # Setting the coordinates to white
        for coord in coordinates:
            if 0 <= coord["x"] < width and 0 <= coord["y"] < height:
                mask[coord["y"], coord["x"]] = 255  # 255 is white in grayscale

        if save:
            cv2.imwrite("./sample_outputs/mask_output.png", mask)

        return mask
    
    def apply_draw_pixels(self, original_image, coordinates, size, save=False):
        # Generate the mask
        mask = self.generate_mask(coordinates, size, save)

        # Create a copy of the original image to modify
        drawn_image = original_image.copy()

        # Set pixels to black (RGB: [0, 0, 0]) where the mask is white
        drawn_image[mask == 255] = [0, 0, 0]

        # Save the output image if needed
        if save:
            cv2.imwrite("./sample_outputs/blacked_out_output.png", cv2.cvtColor(drawn_image, cv2.COLOR_RGB2BGR))

        return drawn_image



    def apply_noisy_mask(self, original_image, coordinates, size, drawn_coordinates = [], noise_intensity=100, noise_density=0.02, save=False):
        if len(drawn_coordinates) > 0:
            original_image = self.apply_draw_pixels(original_image, drawn_coordinates, size)

        # Generate the mask
        intensity = (noise_intensity / 100) * 255
        mask = self.generate_mask(coordinates, size, save)

        # Create a noise layer, but only add noise sparsely where the mask is not white
        noise = np.random.choice([0, intensity], size=(size[1], size[0], 3), 
                                 p=[1-noise_density, noise_density]).astype(np.uint8)
        
        # Create an overlay where the noise will only show up on non-masked areas (mask is black)
        # Noise should only apply where the mask is black
        # noise_mask = mask == 0
        noise_mask = mask == 255
        noise_overlay = np.zeros_like(original_image)
        noise_overlay[noise_mask] = noise[noise_mask]

        # Combine the original image with the noise overlay
        combined_image = cv2.add(original_image, noise_overlay)

        if save:
            cv2.imwrite("./sample_outputs/noisy_output.png", cv2.cvtColor(combined_image, cv2.COLOR_RGB2BGR))

        return combined_image
    

    def apply_gaussian_mask(self, original_image, coordinates, size, drawn_coordinates = [], blur_intensity=25, save=False):
        if len(drawn_coordinates) > 0:
            original_image = self.apply_draw_pixels(original_image, drawn_coordinates, size)
        
        blur_radius = int((blur_intensity / 100) * 25)

        # Generate the mask
        mask = self.generate_mask(coordinates, size, save)

        # Apply Gaussian blur to the entire image
        blurred_image = cv2.GaussianBlur(original_image, (2*blur_radius + 1, 2*blur_radius + 1), blur_radius)

        # Where mask is white, revert to original image
        # Use mask to blend the blurred and original image
        combined_image = np.where(mask[:,:,None] == 0, original_image, blurred_image)

        if save:
            cv2.imwrite("./sample_outputs/blurred_output.png", cv2.cvtColor(combined_image, cv2.COLOR_RGB2BGR))

        return combined_image


    def apply_bilateral_filter(self, original_image, coordinates, size, drawn_coordinates = [], blur_intensity=25, save=False):
        if len(drawn_coordinates) > 0:
            original_image = self.apply_draw_pixels(original_image, drawn_coordinates, size)
        
        # Determine the diameter of the pixel neighborhood
        d = 9  # Fixed value or you can set it based on blur_intensity, e.g., int((blur_intensity / 100) * 9)
        sigmaColor = blur_intensity * 2
        sigmaSpace = blur_intensity * 2

        # Generate the mask
        mask = self.generate_mask(coordinates, size, save)

        # Apply bilateral filter to the entire image
        bilateral_image = cv2.bilateralFilter(original_image, d, sigmaColor, sigmaSpace)

        # Where mask is white, revert to original image
        combined_image = np.where(mask[:, :, None] == 0, original_image, bilateral_image)

        if save:
            cv2.imwrite("./sample_outputs/bilateral_output.png", cv2.cvtColor(combined_image, cv2.COLOR_RGB2BGR))

        return combined_image
    

    def apply_local_enhancement_filter(self, original_image, coordinates, size, noise_intensity=49, save=False):
        epsilon = ((999.999 / 2500) * (noise_intensity - 50)**2 + 0.001) / 70

        print("epsilon", epsilon)

        mask = self.generate_mask(coordinates, size, save)
        mask_pil = Image.fromarray(mask)  # Convert numpy array mask to PIL Image

        # Transform the mask to the same size as the input image tensor
        mask_resized_pil = mask_pil.resize((224, 224))  # Resize to match the size used in image_tensor
        mask_tensor = transforms.ToTensor()(mask_resized_pil).unsqueeze(0)  # Convert to tensor and add batch dimension

        # Initialize and load the pretrained model
        resnet50 = torchvision.models.resnet50(weights=None)
        checkpoint = torch.load("./EmoAiResNet50/CustomResNet50-AffectNet.pth.tar", map_location=torch.device(self.device))
        resnet50.load_state_dict(checkpoint['state_dict'])

        # Image preprocessing
        transform = transforms.Compose([
            transforms.Resize((224, 224)),  # Resize image to 224x224
            transforms.ToTensor(),
        ])

        original_image = cv2.cvtColor(original_image, cv2.COLOR_BGR2RGB)
        original_image_pil = Image.fromarray(original_image)

        image_tensor = transform(original_image_pil).unsqueeze(0).to(self.device)

        # Forward pass
        image_tensor.requires_grad = True
        resnet50.eval()
        logit = resnet50(image_tensor)
        _, predictions = logit.max(1)
        label = predictions.item()

        # Backward pass
        label_tensor = torch.tensor([label], device=self.device)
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