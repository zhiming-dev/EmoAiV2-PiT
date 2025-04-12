import { Container, Row, Col } from "react-bootstrap";
import emoai_input_screenshot from "../../images/emoai_input_screenshot.png";
import emoai_output_screenshot from "../../images/emoai_output_screenshot.png";
import emoai_visulization_screenshot from "../../images/emoai_visulization_screenshot.png";
import emo_input_instruction from "../../images/emo_input_instruction.png";
import emo_output_instruction from "../../images/emo_output_instruction.png";
import gradcam_sample from "../../images/gradcam_sample.png";
import guided_gradcam_sample from "../../images/guided_gradcam_sample.png";

export default function StudyOneInstructionPageTwo(){
    return (
        <Container className="study-item">
            <Row>
                <h1 style={{ fontWeight: 'bold'}}>Study One Introduction</h1>
                <Container>
                    <Row>
                        <h5>In the study one, feel free to become familiar with our interface and freely explore FEAI.</h5>
                        <br /><br />
                        <h5><strong style={{color:'red'}}>Note:</strong> Feel free to contact to the researchers whenever you have any questions </h5>
                    </Row>
                    <Row>
                        <Col style={{textAlign:"center"}}>
                            <h5><strong>INPUT</strong></h5>
                            <img style={{width: "100%"}} src={emoai_input_screenshot} alt="emoai_input_screenshot" />
                        </Col>

                        <Col style={{textAlign:"center"}}>
                            <h5><strong>OUTPUT</strong></h5>
                            <img style={{width: "100%"}} src={emoai_output_screenshot} alt="emoai_output_screenshot" />
                        </Col>
                    </Row>
                    <Row style={{textAlign:"center"}}>
                        <h1><strong>EXPLANATION</strong></h1>
                        <img style={{width: "100%"}} src={emoai_visulization_screenshot} alt="emoai_visulization_screenshot" />
                    </Row>
                    <Row>
                        <h2><strong>INPUT</strong></h2>
                        <h5>Please upload the images you would like FEAI to analyze for emotional predictions.</h5>
                        <img style={{width: "100%"}} src={emo_input_instruction} alt="emo_input_instruction" />
                    </Row>
                    <Row>
                        <h2><strong>OUTPUT</strong></h2>
                        <img style={{width: "100%"}} src={emo_output_instruction} alt="emo_output_instruction" />
                    </Row>

                    <Row>
                        <h2><strong>EXPLANATION</strong></h2>
                        <h4>We use <span className="highlight">Grad-CAM</span> and <span className="highlight">Guided Grad-CAM</span> as 
                        two interpretable AI visualization methods to illustrate the basis for FEAI's predictions.</h4>
                    </Row>

                    <Row>
                        <Col>
                            <img style={{width: "100%"}} src={gradcam_sample} alt="gradcam_sample" />
                        </Col>
                        <Col>
                            <img style={{width: "100%"}} src={guided_gradcam_sample} alt="guided_gradcam_sample" />
                        </Col>
                    </Row>
                    <p>
                        For Grad-CAM, the color spectrum ranges from cool colors (blue) to warm colors (red), indicating the attention 
                        weight from light to heavy. In other words, the warm-colored areas are the regions that the model considers most 
                        important. Similarly, Guided Grad-CAM uses higher color saturation to outline the regions of interest, providing 
                        more precise information about the model's focus areas.
                    </p>
                    
                    <h4><strong style={{color:'#e352fc'}}>Now, freely explore the FEAI!, You have <span className="highlight">20 mins</span> to do the exploration!</strong></h4>
                </Container>
            </Row>
        </Container>
    );
};