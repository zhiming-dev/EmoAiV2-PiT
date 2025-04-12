import cv2
import json 
import numpy as np
import base64
from flask_cors import CORS 
from flask import Flask, request, jsonify

from EmoAiResNet50 import CustomResNet50, MaskGenerator, visualizers


app = Flask(__name__)
CORS(app)

def generate_image_buffer(image):
    _, buffered = cv2.imencode('.png', image)
    image_base64 = base64.b64encode(buffered.tobytes()).decode('utf-8')
    return image_base64

def resize_image_to_fit_canvas(image, canvas_size):
    # Get image and canvas dimensions
    image_h, image_w = image.shape[:2]
    canvas_w, canvas_h = canvas_size

    # Compute the scaling factors to fit the image within the canvas while maintaining the aspect ratio
    # Scale down based on the smaller ratio to ensure fit
    # Calculate the new dimensions while maintaining the aspect ratio
    # Resize the image
    scale_w = canvas_w / image_w
    scale_h = canvas_h / image_h
    scale = min(scale_w, scale_h)

    new_w = int(image_w * scale)
    new_h = int(image_h * scale)

    resized_image = cv2.resize(image, (new_w, new_h), interpolation=cv2.INTER_LINEAR)

    return resized_image


def remove_padding_from_image(image, top_padding, bottom_padding, left_padding, right_padding):
    # Crop the image by removing the padding applied earlier
    cropped_image = image[top_padding:image.shape[0] - bottom_padding, left_padding:image.shape[1] - right_padding]
    return cropped_image


@app.route('/process_image', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return 'No file uploaded', 400
    file = request.files['file']
    if file.filename == '':
        return 'No file selected', 400

    # Get mask coordinates and canvas size from the request form data
    mask_coordinates = json.loads(request.form['mask_coordinates'])
    draw_coordinates = json.loads(request.form['draw_coordinates'])
    canvas_size = json.loads(request.form['canvas_size'])
    canvas_width, canvas_height = canvas_size['width'], canvas_size['height']

    noise_type = str(request.form['noise_type'])
    noise_intensity = int(request.form['noise_intensity'])

    is_annotated = len(mask_coordinates) > 0 or len(draw_coordinates) > 0

    # Read the uploaded image
    file_bytes = np.asarray(bytearray(file.stream.read()), dtype=np.uint8)
    input_image = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

    # Resize the image to fit inside the canvas while maintaining aspect ratio
    resized_image = resize_image_to_fit_canvas(input_image, (canvas_width, canvas_height))

    # Calculate padding to center the resized image within the canvas
    pad_height = canvas_height - resized_image.shape[0]
    pad_width = canvas_width - resized_image.shape[1]

    top_padding = pad_height // 2
    left_padding = pad_width // 2
    bottom_padding = pad_height - top_padding
    right_padding = pad_width - left_padding

    # Apply padding to the resized image to match the canvas size
    padded_image = cv2.copyMakeBorder(resized_image, top_padding, bottom_padding, left_padding, right_padding, cv2.BORDER_CONSTANT, value=[0, 0, 0])

    print("Original image size:", input_image.shape)
    print("canvas_size:", canvas_size)
    print("Resized image size:", resized_image.shape)
    print("Padded image size:", padded_image.shape)
    print("Mask coordinates (first 5):", mask_coordinates[:5])
    print("Draw coordinates (first 5):", draw_coordinates[:5])

    if is_annotated:
        if noise_type == 'random':
            masked_image = MaskGenerator.MaskGenerator().apply_noisy_mask(padded_image, mask_coordinates, (canvas_width, canvas_height), draw_coordinates, noise_intensity, save=True)
        elif noise_type == 'bilateral':
            masked_image = MaskGenerator.MaskGenerator().apply_bilateral_filter(padded_image, mask_coordinates, (canvas_width, canvas_height), draw_coordinates, noise_intensity, save=True)
        elif noise_type == 'local_enhancement':
            masked_image = MaskGenerator.MaskGenerator().apply_local_enhancement_filter(padded_image, mask_coordinates, (canvas_width, canvas_height), draw_coordinates, noise_intensity, save=True)
        else:
            masked_image = MaskGenerator.MaskGenerator().apply_gaussian_mask(padded_image, mask_coordinates, (canvas_width, canvas_height), draw_coordinates, noise_intensity, save=True)

        masked_image = remove_padding_from_image(masked_image, top_padding, bottom_padding, left_padding, right_padding)

        _, buffered_masked_image = cv2.imencode('.png', masked_image)
        masked_image_base64 = base64.b64encode(buffered_masked_image.tobytes()).decode('utf-8')
    else:
        # masked_image_base64 = ''
        masked_image_base64 = "R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="

    target_input_image = masked_image if is_annotated else input_image

    resnet50 = CustomResNet50.ResNet50()
    resnet50_model = resnet50.resnet50
    visualizer = visualizers.Visualizer(resnet50_model, 4)

    # Base64 encode the padded image for the response
    original_image_base64 = generate_image_buffer(input_image)

    # Run the model for predictions
    pred = resnet50.run_model(target_input_image)

    # Generate Grad-CAM and Guided Grad-CAM images
    _, gradcam_image = visualizer.calc_gradcam(target_input_image)
    gradcam_image_base64 = generate_image_buffer(gradcam_image)

    # Guided GradCAM has its own squared size, resizing it back to the original image size
    ggc_image = visualizers.Visualizer(resnet50_model, 4).calc_guided_gradcam(target_input_image, [0])
    ggc_image = cv2.resize(ggc_image, (resized_image.shape[1], resized_image.shape[0]), interpolation=cv2.INTER_LINEAR)
    ggc_image_base64 = generate_image_buffer(ggc_image)

    # Construct the response object
    response_data = {
        'results': pred,
        'original': original_image_base64,
        'masked_image': masked_image_base64,
        'gradcam_image': gradcam_image_base64,
        'guided_gradcam_image': ggc_image_base64,
    }

    return jsonify(response_data)

@app.route('/test', methods=['GET'])
def Get_Status():
    return "hello status ok"

if __name__ == '__main__':
    app.run(host='127.0.0.1', debug=True, port=5100)
