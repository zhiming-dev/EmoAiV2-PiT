# Getting Started

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app) for the front-end user interface, Docker for containerzed Python Flusk EmoAI model, and MongoDb for user account and activity management.

# Branch Overview

This repository contains two primary branches: **main** and **prod**. The key differences between these branches are their service configurations:

- **main**: Configured to run on the local host.
- **prod**: Configured to run on production servers.

# Change Request Workflow

To contribute to the web application, always start by checking out the **main** branch. Please follow these steps to make and submit changes:

1. Create a new branch from **main** (i.e. **zhiming_dev**):
   ```bash
   git checkout -b <your_branch> origin/main
    ```
2. Make your changes and thoroughly test them.
3. Submit a pull request from **<your_branch>** to main.
4. After the changes are merged, submit a pull request from main to prod for deployment.


# Deployment Process

### Overview
The web application comprises four major services:

1. **Dockerized MongoDB Service**: Handles the application's database requirements.
2. **Dockerized Backend EmoAI Service**: Processes AI-based tasks, such as AffectNet analysis using ResNet50.
3. **Node.js React Frontend Service**: Serves the application's user interface.
4. **Node.js Backend API Service (`server.js`)**: Acts as the intermediary between the frontend and backend services.

## Deploy Server Side Service on eai.lmc.gatech.edu

### Clone the reporstory and checkout to the `prod` branch

Please clone the repo using the following command: 
```bash
git clone https://github.com/zhiming-dev/EmoAiV2.git
```

then checkout to the `prod` branch using the following command: 
```bash
git checkout -b prod origin/prod
```

### Build the EmoAI Service Docker Image
Navigate to the `./EmoAiV2/EmoServices` directory. Before proceeding, ensure you download the required model `.tar` file from our [Google Drive](https://drive.google.com/file/d/1JE-CfJvoxSBC-SJ-kA9nT_NiPZ_KYWs6/view?usp=sharing). Place the file in the appropriate location as specified in the service documentation.

Once the model file is in place, build the Docker image using the following command:

```bash
docker build -t mraplusapien/emo-ai-affectnethd-restnet50-container-amd64:latest .
```

To run the EmoAI Service Docker image on port 5100, 
```bash
docker run -d -p 5100:5100 mraplusapien/emo-ai-affectnethd-restnet50-container-amd64:latest
```

### Running the MongoDB Service
To spin up the MongoDB Docker Instance, run the following command: 
```bash
docker run -d -p 27017:27017 mongo:latest
```

### Install Dependencies and Run the Intermediate Node.js Server Side Service
Now that we have necessary backend services running, we can run the following command to install necessary node modules under the `./EmoAiV2` directory:

```bash
npm install
```

Then start the intermediate server side service by running the following command:

```bash
npm run server
```

Now you should be able to access the frontend website through the following url:

```bash
https://eai.lmc.gatech.edu/app/api/hello
```

**Note**: To run a service in the background without blocking the main thread, you can use the following `screen` command:

```bash
screen -S <SERVICE_NAME>
```
For example:
```bash
screen -S node_client
```
Once the service is started, you can use the following shortcut to exit the screen session (while keeping it running in the backend):
```bash
ctrl + a
```
then 

```bash
d
```

For more information, please refer to [this documentation](https://www.geeksforgeeks.org/screen-command-in-linux-with-examples/).


## Deploy Server Side Service on emoai.lmc.gatech.edu

### Clone the reporstory and checkout to the `prod` branch

Please clone the repo using the following command: 
```bash
git clone https://github.com/zhiming-dev/EmoAiV2.git
```

then checkout to the `prod` branch using the following command: 
```bash
git checkout -b prod origin/prod
```

### Install Dependencies and Run the Node.js Client Side Service
Run the following command to install necessary node modules under the `./EmoAiV2` directory:

```bash
npm install
```

Then start the intermediate server side service by running the following command:

```bash
npm run client
```

Now you should be able to access the frontend website through the following url:

```bash
https://emoai.lmc.gatech.edu/
```

### Please contact [Mel Richard](mel@gatech.edu) for support on DNS configuration and SSL setup.


# Run Web App Locally

### `npm run dev`
Uses parallel to run both server and client at the same time.

### `npm run client`
Run client at port `3000`

### `npm run server`
Run server at port `2333`

### `npm run build`

Builds the app for production to the `build` folder.\
It bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://create-react-app.dev/docs/deployment/) for more information.


## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
