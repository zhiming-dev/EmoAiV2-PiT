# This is Docker configuration file for ResNet50 Services
# Running the following command under the ./EmoServices directory will build a docker image with the latest changes
# 
#   docker build -t mraplusapien/emo-ai-restnet50-container:latest .
# 
# This will build docker images with all configurations and dependencies installed.
# Running the following command will push the newly built docker image to Docker Hub for distribution
# 
#   docker push mraplusapien/emo-ai-restnet50-container:latest
# 
# lastly, run the following command or use Docker Desktop to start the services in docker
# 
#   docker run mraplusapien/emo-ai-restnet50-container:latest
#

# FROM python:3.12-slim
FROM python:3.10-slim

# Install necessary system libraries
RUN apt-get update && apt-get install -y \
    gcc libc-dev libjpeg-dev libpng-dev libtiff-dev libwebp-dev \
    zlib1g-dev libopenblas-dev liblapack-dev \
    libopencv-dev python3-opencv  # Installing pre-built OpenCV libraries for Python

# Set the working directory in the container
WORKDIR /app

# Copy the current directory contents into the container at /app
COPY . /app

# Install Python dependencies
RUN pip install -r requirements.txt

# Expose the port the app runs on
EXPOSE 5100/tcp

# Command to run the server
CMD ["python", "./server.py"]
