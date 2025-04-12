import { Container, Row, Col } from "react-bootstrap";
import './IntroWithConsent.css';

export default function StudyOneInstructionPageTwo(){
    return (
        <Container className="study-item">
            <Row>
                <h1 style={{ fontWeight: 'bold'}}>Study Introduction</h1>
                <Container style={{width:'90%'}}>
                    <br></br>
                    <h1 className="subtitle">What's this study aim for?</h1>
                    <Row>
                    <p>Facial-based Emotion AI predicts emotions based on facial expressions. 
                        It is widely deployed in many impactful, yet controversial contexts.
                        We are introducing the EmoAI website to help individuals without AI background to learn about facial-based Emotion AI, supporting critical AI literacy. </p>
                    <br />

                    <p >We are requesting your <strong className="highlight">honest, candid</strong> feedback on your <strong className="highlight">
                    experiences, interpretations, judgments, suggestions and comments</strong> to help improve this work-in-progress website.</p>

                    
                    </Row>
                    <br />
                    <h1 className="subtitle">Who are we?</h1>
                    <Row>

                    <p>
                        We are Xingyu Li (Ph.D. student), Zhiming Dai (Master student), and Dr.Noura Howell
                        from the Future Feelings Lab in Georgia Tech's Digital Media department.
                    </p>
                    </Row>

                </Container>
            </Row>
        </Container>
    );
};