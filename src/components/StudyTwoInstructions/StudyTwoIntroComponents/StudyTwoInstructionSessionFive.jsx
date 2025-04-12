import { Container, Row, Col } from "react-bootstrap";
import crop_image from "../../../images/crop.png"
import draw_image from "../../../images/draw.png"
import React, { useRef, useState, useEffect, useContext } from 'react';
import blur_image from"../../../images/blur.png"



export default function StudyTwoInstructionSessionFive(){
    const [drawingWidth, setDrawingWidth] = useState(50);
    const [blurWidth, setBlurWidth] = useState(50);
    const [blurAmount, setBlurAmount] = useState(5); // State to manage the blur amount

    const handleBlurAmountChange = (e) => {
        setBlurAmount(e.target.value);
    };

    const handleWidthChange = (e) => {
        setDrawingWidth(e.target.value);
    };
    const handleBlurChange = (e) => {
        setBlurWidth(e.target.value);
    };
    return (
        <Container className="study-item" style={{width:"90%"}}>
            <br />
            <Row>
            <h1 className="subtitle">Session Five</h1>
                <Container>
                <p className="highlight sentence">Explore further! Try editing the images to see the results.</p>
                <p>In the Session Five, we encourage you to explore more freely. 
                    We provide some basic tools that enable you to edit images.</p>                            
                </Container>
            </Row>
            <Row className="justify-content-center">
                <Col md={8}>
                <Row >
                <h4>Crop</h4>
                </Row>
                <Row className="position-relative" style={{ width: '100%' }}>
                    <Col style={{position: 'absolute', top: '0', left: '0', zIndex: 1, paddingLeft: 0, paddingRight: 0 }}>
                        <button
                            type="button"
                            className="button annotation-control-btn"
                            disabled
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)'}}
                        >
                            <i className='bx bx-crop control-button-icon' />
                            <div className="text control-button-text">Crop</div>
                        </button>
                    </Col>
                    <Col style={{ paddingLeft: '30px', paddingTop: '30px' }}>
                        <img
                            className="img-studytwo"
                            style={{ width: "100%", position: 'relative' }}
                            src={crop_image}
                            alt="studyTwo_image_set_sessionThree"
                        />
                    </Col>
                </Row>
                <Row >
                <h4>Draw</h4>
                </Row>
                <Row className="position-relative" style={{ width: '100%' }}>
                    <Col style={{position: 'absolute', top: '0', left: '0', zIndex: 1, paddingLeft: 0, paddingRight: 0 }}>
                        <button
                            type="button"
                            className="button annotation-control-btn"
                            disabled
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)'}}
                        >
                            <i className='bx bxs-pen control-button-icon' />
                            <div className="text control-button-text">Draw</div>
                        </button>
                    </Col>
                    <Col style={{position: 'absolute', top: '0', left: '60%', zIndex: 1, paddingLeft: 0, paddingRight: 0 }}>
                        <button
                            type="button"
                            className="button annotation-control-btn"
                            disabled
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)'}}
                        >
                            <i className='bx bx-eraser control-button-icon' />
                            <div className="text control-button-text">Clear</div>
                        </button>
                    </Col>
                    <Col style={{ paddingLeft: '30px', paddingTop: '30px' }}>
                        <img
                            className="img-studytwo"
                            style={{ width: "100%", position: 'relative' }}
                            src={draw_image}
                            alt="studyTwo_image_set_sessionThree"
                        />
                    </Col>
                    <Col style={{position: 'absolute', top: '40%', left: '45%', zIndex: 1, paddingLeft: 0, paddingRight: 0 }}>
                    <div
                        style={{
                            width: `${drawingWidth/2}px`,
                            height: `${drawingWidth/2}px`,
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            borderRadius: '50%',
                            border: '2px solid white',
                            position: 'absolute',
                            zIndex: 2,
                            transform: 'translate(-50%, -50%)',
                        }}
                    />
                    </Col>
                </Row>
                <Row>
                    <div >
                    <p style={{ display: 'inline', marginRight: '8px' }}>The drawing width can be adjusted:</p>
                    <input
                        type="range"
                        min="1"
                        max="100"
                        value={drawingWidth}
                        onChange={handleWidthChange}
                        style={{ display: 'inline' }}
                    />
                    </div>
                </Row>


                <Row >
                <h4>Blur</h4>
                </Row>
                <Row className="position-relative" style={{ width: '100%' }}>
                    <Col style={{position: 'absolute', top: '0', left: '0', zIndex: 1, paddingLeft: 0, paddingRight: 0 }}>
                        <button
                            type="button"
                            className="button annotation-control-btn"
                            disabled
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)'}}
                        >
                            <i className='bx bxs-brush control-button-icon' />
                            <div className="text control-button-text">Blur</div>
                        </button>
                    </Col>

                    <Col style={{ paddingLeft: '30px', paddingTop: '30px' }}>
                        <img
                            className="img-studytwo"
                            style={{ width: "100%", position: 'relative' }}
                            src={blur_image}
                            alt="studyTwo_image_set_sessionThree"
                        />
                    </Col>
                    <Col style={{position: 'absolute', top: '60%', left: '45%', zIndex: 1, paddingLeft: 0, paddingRight: 0 }}>
                    <div
                        style={{
                            width: `${blurWidth/2}px`,
                            height: `${blurWidth/2}px`,
                            backgroundColor: 'rgba(255, 2255, 255, 0.8)',
                            borderRadius: '50%',
                            border: '2px solid black',
                            position: 'absolute',
                            zIndex: 2,
                            transform: 'translate(-50%, -50%)',
                        }}
                    />
                    </Col>

                    <Col style={{position: 'absolute', top: '60%', left: '76%', zIndex: 2, paddingLeft: 0, paddingRight: 0 }}>
                    <div className='blur-overlay'
                    style={{
                        backdropFilter: `blur(${blurAmount}px)`,
                        transition: 'backdrop-filter 0.3s ease',
                        width:'80px',
                        height:'30px',
                        borderRadius:'15px',
                    }}/>
                    </Col>
                </Row>
                <Row>
                    <div >
                    <p style={{ display: 'inline', marginRight: '8px' }}>The blur brush's width can be adjusted:</p>
                    <input
                        type="range"
                        min="1"
                        max="100"
                        value={blurWidth}
                        onChange={handleBlurChange}
                        style={{ display: 'inline' }}
                    />
                    </div>
                </Row>
                <Row>
                    <div >
                    <p style={{ display: 'inline', marginRight: '8px' }}>The blury intensity can be adjusted:</p>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={blurAmount}
                        onChange={handleBlurAmountChange}
                        style={{ display: 'inline' }}
                    />
                    </div>
                </Row>
                </Col>
            </Row>
        </Container>
    );
};