import { Container, Row, Col } from "react-bootstrap";
import studyTwo_image_set_sessionTwo_one from "../../../images/studyTwo_image_set_sessionTwo_one.png"
import studyTwo_image_set_sessionTwo_two from "../../../images/studyTwo_image_set_sessionTwo_two.png"


export default function StudyOneInstructionPageTwo(){
    return (
        <Container className="study-item" style={{width:"90%"}}>
            <br />
            <Row>
            <h1 className="subtitle">Session Two</h1>
                <Container>
                <p>What if people change the position of their heads or have decorations on their faces? 
                    What impact will these factors have on the results?</p> 
                <br />
                <Row>
                    <Col style={{textAlign:"center"}}>
                        <img style={{width: "80%"}} src={studyTwo_image_set_sessionTwo_one} alt="studyTwo_image_set_sessionTwo_one" />
                        <p><strong>(a)</strong> Front face  <strong>(b)</strong> Faces from multiple angles  <strong>(c)</strong> Face with glasses</p> 
                    </Col>
                </Row>
                <Row>
                <p>What if the lighting conditions are changed? What if the photo's blurriness changes?</p>
                </Row> 
                <Row>
                    <Col style={{textAlign:"center"}}>
                        <img style={{width: "80%"}} src={studyTwo_image_set_sessionTwo_two} alt="studyTwo_image_set_sessionTwo_two" />
                        <p><strong>(a)</strong> Front face  <strong>(b)</strong> Faces under different light conditions  <strong>(c)</strong> Blurry face</p> 
                    </Col>
                </Row>                            
                </Container>
            </Row>
        </Container>
    );
};