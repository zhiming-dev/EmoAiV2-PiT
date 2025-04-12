import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import MongoRequestHandler from "../../helpers/MongoRequestHandler";
import { motion } from "framer-motion";

import "./Dev.css";



export default function Dev() {
    const fileInputRef = useRef(null);
    const [imageData, setImageData] = useState(null);
    const [imageName, setImageName] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState("");
    const [availableFor, setAvailableFor] = useState("study_one");

    const [nodeServerStatus, setNodeServerStatus] = useState("");
    const [emoAiServiceStatus, setEmoAiServiceStatus] = useState("");
    const [databaseStatus, setDatabaseStatus] = useState("");

    const NODE_SERVER_BASE_URL = 'http://localhost:2333';
    const EXPECTED_HELLO_MESSGAE = 'Hey Yo!';
    const EXPECTED_EMO_AI_SERVICE_RESPONSE_STATUS = 405;
    const EXPECTED_DATABASE_RESPONSE_MESSAGE = 'Invalid username or password';

    const ONLINE = "online";
    const OFFLINE = "offline";
    
    useEffect(() => {
        testNodeServerStatus();
        testDatabaseStatus();
        testEmoAiServiceStatus();
    }, []);

    const testDatabaseStatus = async () => {
        const fakeLoginPayload = { username: "fake_username", password: "fake_password" };
        let status = OFFLINE;

        try {
            const response = await fetch(`${NODE_SERVER_BASE_URL}/api/login`, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(fakeLoginPayload)
            });

            // Expected response is 'Invalid username or password' as username and password are fake
            const data = await response.json();
            if(data.message === EXPECTED_DATABASE_RESPONSE_MESSAGE || response.status === 400) {
                status = ONLINE;
            }

        } catch (error) {
            console.error('Database offline:', error);
        }

        setDatabaseStatus(status);
    };

    const testNodeServerStatus = async () => {
        let status = OFFLINE;

        try {
            const response = await fetch(`${NODE_SERVER_BASE_URL}/api/hello`, {
                method: 'GET',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
            });

            // Expected response is 'Hey Yo!'
            const data = await response.text();

            console.log(data)

            if(data === EXPECTED_HELLO_MESSGAE) {
                status = ONLINE;
            }

        } catch (error) {
            console.error('Database offline:', error);
        }

        setNodeServerStatus(status);        
    };

    const testEmoAiServiceStatus = async () => {
        let status = OFFLINE;

        try {
            const response = await fetch('http://localhost:5100/process_image', { 
                method: 'POST',
                mode: 'no-cors'
            });
    
            console.log(response);

            // No health check API has been configured yet. So just pinging the service to see if it's reachable
            // if not reachable -> 404, if internal server error -> 500, if service is up -> 405 (because it's configured as POST)
            if(response.status === EXPECTED_EMO_AI_SERVICE_RESPONSE_STATUS || response.status === 400) {
                status = ONLINE;
            }
    
        } catch (error) {
            console.error("Service is not reachable:", error);
        }

        setEmoAiServiceStatus(status);
    };

    const selectImageOnClick = () => {
        fileInputRef.current.click();
    };

    const handleImageNameChange = (e) => {
        setImageName(e.target.value);
    };

    const handleImageChange = (event) => {
        setFeedbackMessage("");

        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setImageData(e.target.result);
            };
            reader.readAsDataURL(file);

            if (!imageName) {
                setImageName(file.name.split('.')[0]);
            }
        }
    };

    const uploadImage = async () => {
        if (imageData) {
            const mongoRequestHandler = new MongoRequestHandler();
            const imagePayload = {
                imageUrl: `${imageData}`,
                imageId: imageName,
                availableFor: availableFor
            };

            try {
                const result = await mongoRequestHandler.handleInsertSampleImage(imagePayload);
                if (result.sample) {
                    setFeedbackMessage("Image uploaded successfully!");
                } else {
                    setFeedbackMessage("Failed to upload image.");
                }
            } catch (error) {
                setFeedbackMessage("Failed to upload image. Error: ", error);
            }
        } else {
            setFeedbackMessage("Please select an image first.");
        }
    };

    return (
        <div className="content">
            <div className="tabcontent">
                <Container className="study-item">
                    <h1 style={{ fontWeight: 'bold' }}>Dev Portal</h1>
                    
                    <Row className="my-4">
                        <Form.Group controlId="formFile" className="mb-3">
                            <h5>Upload a sample image</h5>
                            <Form.Control
                                type="file"
                                ref={fileInputRef}
                                style={{ display: "none" }}
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </Form.Group>
                        
                        <Row>
                            <Col>
                                <Form.Label>Image Preview</Form.Label>
                                <div
                                    className="preview-image-container "
                                    onClick={selectImageOnClick}
                                >
                                    {imageData ? (
                                        <img
                                            src={imageData}
                                            alt="Selected Preview"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "contain",
                                                borderRadius: "4px",
                                            }}
                                        />
                                    ) : (
                                        <p>Click here or the select button below to select an image</p>
                                    )}
                                </div>

                            </Col>

                            <Col>
                                <Form.Group className="my-3">
                                    <Form.Label>Image Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={imageName}
                                        placeholder="Enter image name"
                                        onChange={handleImageNameChange}
                                    />
                                </Form.Group>
                                <Form.Group className="my-3">
                                    <Form.Label>Available For</Form.Label>
                                    <Form.Select 
                                        value={availableFor} 
                                        onChange={(e) => setAvailableFor(e.target.value)}
                                    >
                                        <option value="study_one">Study One</option>
                                        <option value="study_two">Study Two</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>


                        <Row className="mt-3">
                            <motion.button
                                type="button"
                                className="col button select-photo-button me-3"
                                title="Select Image"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.8 }}
                                id="selectImageButton"
                                onClick={selectImageOnClick}
                            >
                                <i className='bx bx-image-add control-button-icon' />
                                <span className="text control-button-text">Select</span>
                            </motion.button>
                            
                            <motion.button
                                type="button"
                                className="col button process-image-button"
                                title="Upload Image"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.8 }}
                                id="uploadImageButton"
                                onClick={uploadImage}
                            >
                                <i className='bx bx-upload control-button-icon' />
                                <span className="text control-button-text">Upload</span>
                            </motion.button>
                        </Row>
                    </Row>

                    {feedbackMessage && <p className="mt-2">{feedbackMessage}</p>}



                    <div className="status-banner">
                        <Container>
                            <Row className="status-row">
                                <Col className="status-container">
                                    <h5 className="status-text">
                                        Node Server Status:{" "}
                                        {nodeServerStatus ? (
                                            <span className={`status-indicator ${nodeServerStatus}`}>
                                                <i className={nodeServerStatus === ONLINE ? "bx bx-station" : "bx bx-no-signal"} />
                                                <span>{nodeServerStatus}</span>
                                            </span>
                                        ) : (
                                            <div className="loader loading"/>
                                        )}
                                    </h5>
                                </Col>

                                <Col className="status-container">
                                    <h5 className="status-text">
                                        Emo AI Service Status:{" "}
                                        {emoAiServiceStatus ? (
                                            <span className={`status-indicator ${emoAiServiceStatus}`}>
                                                <i className={emoAiServiceStatus === ONLINE ? "bx bx-station" : "bx bx-no-signal"} />
                                                <span>{emoAiServiceStatus}</span>
                                            </span>
                                        ) : (
                                            <div className="loader loading"/>
                                        )}
                                    </h5>
                                </Col>

                                <Col className="status-container">
                                    <h5 className="status-text">
                                        Database Status:{" "}
                                        {databaseStatus ? (
                                            <span className={`status-indicator ${databaseStatus}`}>
                                                <i className={databaseStatus === ONLINE ? "bx bx-station" : "bx bx-no-signal"} />
                                                <span>{databaseStatus}</span>
                                            </span>
                                        ) : (
                                            <div className="loader loading"/>
                                        )}
                                    </h5>
                                </Col>
                            </Row>
                        </Container>
                    </div>


                </Container>
            </div>
        </div>
    );
}
