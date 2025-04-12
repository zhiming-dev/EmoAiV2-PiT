import { Container, Row, Col } from "react-bootstrap";
import image_set_one from "../../../images/studyTwo_image_set_1.png"


export default function StudyOneInstructionPageTwo(){
    return (
        <Container className="study-item">
            <Row>
                <h1 style={{ fontWeight: 'bold'}}>Study Two Introduction</h1>
                <Container style={{width:"90%"}}>
                    <br></br>
                    <p className="highlight sentence">Congratulation! You already used FEAI ! </p>
                    <Row>
                        <p>Now we will conduct more explorations. 
                            We will provide you with several sets of photos for you to try. 
                            After trying them, you can conduct more free exploration.</p>
                    </Row>
                    <br />
                    <h1 className="subtitle">Session One</h1>
                    <Row>
                    <p>Try photos of people of different <strong className="highlight">genders</strong> and <strong className="highlight">races</strong>. </p>
                    <br />
                    <p>To avoid the influence of other factors (such as clothing, environment, lighting, background, etc.), 
                    we have processed the images by standardizing the face sizes and blurring the backgrounds.</p>
                    </Row>
                    <br />
                    <Row>
                        <Col style={{textAlign:"center"}}>
                            <img className="img-studytwo"style={{width: "80%"}} src={image_set_one} alt="image_set_one" />
                        </Col>
                    </Row>
                    <br />   
                    <h4 className="highlight sentence">Let’s try the above four pictures in our FEAI</h4>
                </Container>
            </Row>
        </Container>
    );
};