// import { Container, Row, Col } from "react-bootstrap";
// import './IntroWithConsent.css';

// export default function StudyOneInstructionPageTwo() {
//     const steps = [
//         { icon: 'bx-edit-alt', label: 'Signature', duration: '5 mins', color: '#FFD700', description:'Sign the consent form'},
//         { icon: 'bx-notepad', label: 'Phase One', duration: '20-25 mins', color: '#00FF00',description:'Be familiar with the web interface & have a basic understanding of Emotion AI ' },
//         { icon: 'bx-notepad', label: 'Phase Two', duration: '20-25 mins', color: '#00CED1', description:'Read documents & keep explore Emotion AI'},
//         { icon: 'bx-notepad', label: 'Break', duration: '5 mins', color: '#FF69B4' ,description:''},
//         { icon: 'bx-microphone', label: 'Interview', duration: '20-25 mins', color: 'rgb(128, 119, 255)', description:'Finish the post questionnaires and do the interview'},
//     ];

//     return (
//         <Container className="study-item">
//             <Row className="justify-content-center">
//                 <Container style={{ width: '90%' }}>
//                     <br />
//                     <h1 className="subtitle">How do we study?</h1>
//                     <Row>
//                         <p>
//                             You will experience our facial-based Emotion AI website, which allows you to upload images and see Emotion AI classifications and explanations.
//                             During your interaction with the website, you are free to share your opinions about the website, and after the experience, 
//                             you are invited to participate in an interview.
//                         </p>
//                     </Row>
//                     <Row className='study-steps-wrapper d-flex'>
//                         {steps.map((step, index) => (
//                             <Col 
//                                 key={index} 
//                                 className={`step-col step-col-${index + 1} d-flex flex-column align-items-center justify-content-center`}
//                                 style={{
//                                     flex: (index === 0 || index === 3) ? 1 : 4
//                                 }}
//                             >
//                                 <i className={`bx ${step.icon} icon`} aria-label={step.label}></i>
//                                 <p>{step.label}</p>
//                                 <div className="duration">{step.duration}</div>
//                                 <br />
//                                 <div className="bar-wrapper">
//                                     <div 
//                                         className="bar" 
//                                         style={{ 
//                                             backgroundColor: step.color 
//                                         }}
//                                         title={`${step.label}: ${step.duration}`}
//                                     ></div>
//                                 </div>
//                             </Col>
//                         ))}
//                     </Row>

//                     <Row >
//                         {steps.map((step, index) => (
//                             <Col 
//                                 key={index} 
//                                 className={`step-col step-col-${index + 1} d-flex flex-column`}
//                                 style={{
//                                     flex: (index === 0 || index === 3) ? 1 : 4,
//                                     fontSize:`medium`
//                                 }}
//                             >
//                             <p>{step.description}</p>
//                             </Col>
//                         ))}
//                     </Row>
//                     {/* <Row>
//                     <div className="table-responsive">
//                     <table className="study-steps-table">
//                         <thead>
//                             <tr>
//                                 <th>Index</th>
//                                 <th>Steps</th>
//                                 <th>Durations</th>
//                                 <th>Descriptions</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {steps.map((experiment_step, index) => (
//                                 <tr key={index}>
//                                     <td>{index + 1}</td>
//                                     <td>{experiment_step.label}</td>
//                                     <td>{experiment_step.duration}</td>
//                                     <td style={{fontSize:'0.8em'}}>{experiment_step.description}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                     </div>
//                     </Row> */}

//                 </Container>
//             </Row>
//         </Container>
//     );
// }

import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function StudyOneInstructionPageTwo() {
    const steps = [
        { icon: 'bx-edit-alt', label: 'Consent', duration: '5 mins', color: '#FFD700', description: 'Sign the consent form' },
        { icon: 'bx-notepad', label: 'Phase One', duration: '20-25 mins', color: '#00FF00', description: 'Get familiar with the web interface & have a basic understanding of EAI' },
        { icon: 'bx-notepad', label: 'Phase Two', duration: '20-25 mins', color: '#00CED1', description: 'Explore examples of Emotion AI & Keep exploring the advanced interface' },
        { icon: 'bx-notepad', label: 'Break', duration: '5 mins', color: '#FF69B4', description: '' },
        { icon: 'bx-microphone', label: 'Interview', duration: '20-25 mins', color: 'rgb(128, 119, 255)', description: 'Finish the survey & interview' },
    ];

    const [hoveredStep, setHoveredStep] = useState(null);

    return (
        <Container className="study-item">
            <Row className="justify-content-center">
                <Container style={{ width: '90%' }}>
                    <br />
                    <h1 className="subtitle">Study Overview</h1>
                    <Row>
                        <p>
                            You will experience our facial-based Emotion AI website, which allows you to upload images and see Emotion AI classifications and explanations.
                            During your interaction with the website, you are free to share your opinions about the website and ask questions, and after the experience, 
                            you are invited to participate in an interview.
                        </p>
                    </Row>
                    <Row className="study-steps-wrapper d-flex">
                        {steps.map((step, index) => (
                            <Col 
                                key={index} 
                                className={`step-col step-col-${index + 1} d-flex flex-column align-items-center justify-content-center`}
                                style={{
                                    flex: (index === 0 || index === 3) ? 1 : 4,
                                    position: 'relative' 
                                }}
                                onMouseEnter={() => setHoveredStep(index)}
                                onMouseLeave={() => setHoveredStep(null)}
                            >
                                <i className={`bx ${step.icon} icon`} aria-label={step.label}></i>
                                <p>{step.label}</p>
                                <div className="duration">{step.duration}</div>
                                <br />
                                <div className="bar-wrapper">
                                    <div 
                                        className="bar" 
                                        style={{ 
                                            backgroundColor: step.color 
                                        }}
                                        title={`${step.label}: ${step.duration}`}
                                    ></div>
                                </div>
                                {hoveredStep === index && step.description && (
                                    <div className="tooltip">
                                        {step.description}
                                    </div>
                                )}
                            </Col>
                        ))}
                    </Row>
                </Container>
            </Row>
        </Container>
    );
}


