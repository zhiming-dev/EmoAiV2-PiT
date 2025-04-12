import { Container, Row, Col } from "react-bootstrap";
import studyTwo_image_set_sessionThree from "../../../images/EmoAI Study Two Session Three.png"


export default function StudyTwoInstructionSessionThree(){
    return (
        <Container className="study-item" style={{width:"90%"}}>
            <br />
            <Row>
            <h1 className="subtitle">Session Three</h1>
                <Container>
                {/* <h4 className="highlight">Congratulation! You already finished two sessions<i className='bx bx-smile'/></h4> */}
                <p>During the initial two sessions, you've likely observed that variations in input images can influence the output results.
                    But how does the system provide these results? It learns this by trying out thousands of photos where people have annotated the emotions. </p> 
                <p className="highlight sentence">Let's try out the performance of models trained on different datasets!</p>                           
                </Container>
                <Container>
                    <Row >
                        <Col style={{flex: '60%', padding: '10%'}}>
                        <p>Input the image on the right into the model, and use models trained on different datasets to make predictions on the image.</p>
                        </Col>
                        <Col style={{flex: '40%', display: 'flex', justifyContent: 'center', padding: '5%'}}>
                        <img style={{width: "80%"}} src={studyTwo_image_set_sessionThree} className="img-studytwo" alt="studyTwo_image_set_sessionThree" />
                        </Col>
                    </Row>
                </Container>
            </Row>
        </Container>
    );
};