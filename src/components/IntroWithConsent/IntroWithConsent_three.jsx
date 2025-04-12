import { Container, Row, Col } from "react-bootstrap";
import './IntroWithConsent.css';

export default function StudyOneInstructionPageTwo() {
    const steps = [
        { icon: 'bx-edit-alt', label: 'Signature', duration: '5 mins', color: '#FFD700', description:'Read and sign the consent form'},
        { icon: 'bx-notepad', label: 'Phase One', duration: '20-25 mins', color: '#00FF00',description:'Be familiar with the web interface & have a basic understanding of Emotion AI ' },
        { icon: 'bx-notepad', label: 'Phase Two', duration: '20-25 mins', color: '#00CED1', description:'Read some documents & keep explore Emotion AI'},
        { icon: 'bx-notepad', label: 'Break', duration: '5 mins', color: '#FF69B4' ,description:'5 minues quick break'},
        { icon: 'bx-microphone', label: 'Interview', duration: '20-25 mins', color: 'rgb(128, 119, 255)', description:'Finish the post questionnaires and do the interview'},
    ];

    return (
        <Container className="study-item">
            <Row className="justify-content-center">
                <Container style={{ width: '90%' }}>
                    <br />
                    <h1 className="subtitle">How do we collect data?</h1>
                    <Row>
                        <p>
                        When you interact with the website, we require you to open your camera and share your screen. 
                        We ask you to enable your camera to ensure your active participation in the research.
                        You can choose to ask the EAI to analyze their face to get EAI predictions 
                        We will record your camera feed, screen, audio, and your interactions with the website. 
                        However, we will <strong>not</strong> take your whole video feed and run it through EAI.
                        We might use your video to better understand your meaning when we do the interview.
                        After you finish interacting with the website, you will be invited to participate in an interview, 
                        which will also be audio-recorded. 
                        Additionally, we will collect demographic information through a questionnaire.

                        </p>
                    </Row>
                    <br />
                    <h1 className="subtitle">How do we protect your privacy?</h1>
                    <Row>
                        <p>
                            All data will be saved on private drives accessible only to researchers approved by the IRB. 
                            We may use excerpts of audio, screen share, video feed, and/or transcription from the study in public-facing research publications or other public documentation.
                            Though your name will not be exposed, it is possible that people may recognize you based on your face or voice. 
                            Please grant us permission by signing the Media Release Form.
                        </p>
                    </Row>

                </Container>
            </Row>
        </Container>
    );
}