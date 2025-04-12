import cv2
import torch
import torchvision
import torchvision.transforms as transforms

class ResNet50:
    def __init__(self):
        # Setup the device to use CPU only
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        # print("Using device:", self.device)

        # Initialize model
        # Modify the fully connected layer to match the number of classes (7)
        self.resnet50 = torchvision.models.resnet50(weights=None)
        num_ftrs = self.resnet50.fc.in_features
        self.resnet50.fc = torch.nn.Linear(num_ftrs, 8)
        
        # Load weights
        checkpoint = torch.load("./EmoAiResNet50/CustomResNet50-AffectNet.pth.tar", map_location=self.device)
        self.load_checkpoint(checkpoint)

        # Set model to evaluation mode
        self.resnet50.eval()
        self.resnet50 = self.resnet50.to(self.device)

    def load_checkpoint(self, checkpoint):
        self.resnet50.load_state_dict(checkpoint['state_dict'])
        # Additional details can be returned or printed if needed

    def run_model(self, img):
        if img is None:
            raise FileNotFoundError("No file provided")

        # Convert BGR to RGB
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

        # Define the correct transformations
        transform = transforms.Compose([
            transforms.ToPILImage(),  
            transforms.Resize((224, 224)),  # Resize image to 224x224
            transforms.ToTensor(),  # Convert the image to tensor
            transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])  # Normalize the image
        ])

        # Apply the transformations
        img_tensor = transform(img).unsqueeze(0)
        img_tensor = img_tensor.to(self.device)

        # Perform inference
        with torch.no_grad():
            logits = self.resnet50(img_tensor)
            probabilities = torch.nn.functional.softmax(logits, dim=1)
            top8_prob, top8_catid = torch.topk(probabilities, 8)

        # Map predictions back to class labels
        class_types = ['angry', 'contempt', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise']
        # class_types = ['angry', 'disgust', 'fear', 'happy', 'sad', 'surprise', 'neutral']
        pred = {class_types[i]: prob.item() for i, prob in zip(top8_catid[0], top8_prob[0])}

        return pred
