import { Container, Row, Col } from "react-bootstrap";
import emo_category_icon from "../../images/emo_category.png";
import FEAI_icon from "../../images/FEAI_icon.png";
import fer2013_sneak_peak from "../../images/fer2013_sneak_peak.png";
import fer2013_distributions from "../../images/fer2013_distributions.png";
import MouseHoverInfoTooltip from "./MouseHoverInfoTooltip";
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import affectnet_sample from "../../images/affectnet_sample.png"

import ResNet50ArchitectureTooltip from "./ResNet50ArchitectureTooltip";
import icon_one from "../../images/introPageIcon.png"
import icon_two from "../../images/introPageIcon2.png"
import icon_three from "../../images/introPageIcon3.png"
import icon_step_one from "../../images/step_one.png"
import icon_step_two from "../../images/step_two.png"
import icon_step_three from "../../images/step-three.png"
import icon_step_four from "../../images/step-four.png"
import gradcam_sample from "../../images/gradcam.png";
import guided_gradcam_sample from "../../images/guided_gradcam.png";

import './StudyOneInstruction.css'
import { steps } from "framer-motion";

const rootStyles = getComputedStyle(document.documentElement);
const data = [
    { name: 'Surprise', value: 5.0 },
    { name: 'Sad', value: 8.9 },
    { name: 'Happy', value: 46.3},
    { name: 'Fear', value: 2.4 },
    { name: 'Disgust', value: 1.5},
    { name: 'Angry', value: 8.7 },
    { name: 'contempt', value: 1.5 },
    { name: 'Neutral', value: 25.9 },
  ];

const COLORS = [
    rootStyles.getPropertyValue('--surprised-color').trim(),  
    rootStyles.getPropertyValue('--sad-color').trim(),        
    rootStyles.getPropertyValue('--happy-color').trim(),      
    rootStyles.getPropertyValue('--fearful-color').trim(),    
    rootStyles.getPropertyValue('--disgusted-color').trim(),  
    rootStyles.getPropertyValue('--angry-color').trim(), 
    rootStyles.getPropertyValue('--contempt-color').trim(),      
    rootStyles.getPropertyValue('--neutral-color').trim(),    
  ];
  const renderCustomLabel = ({ percent, name, value }) => {
    return `${value}%`;
  };

export default function StudyOneInstructionPageOne(){
    return (
        <Container className="study-item">
            <Row >
                <h1 style={{ fontWeight: 'bold'}}>Welcome to EmoAI!</h1>
                <br /><br /><br />
                <Container style={{width:'90%'}}>

                    {/* <p className="highlight sentence" style={{fontWeight:"bold"}}>Carefully read this page! The knowledge is helpful in the later task. <br />
                        Feel free to <strong className="highlight">contact to the researchers</strong> whenever you have any questions
                    </p> */}

                    <h1 className="subtitle">What's Emotion AI?</h1>
                    <p>
                        Emotion AI refers to technologies that use artificial intelligence techniques to sense, learn about, 
                        and interact with human emotional life. Different types of Emotion AI recognize people's emotions based on different types of data:
                    </p>

                    <br />

                    <Row>
                        <Col style={{textAlign:'center'}}>
                        <img className="img-studytwo"style={{width: "70%"}} src={icon_one} alt="icon_one" />
                        </Col>
                    </Row>
                    <br />
                    <p className="highlight sentence" style={{fontWeight:"bold"}}>We focus on <strong className="highlight">facial expression based Emotion AI (FEAI)</strong> ! </p>
                    <br />
                    <Row>
                    <h1 className="subtitle">Why we focus on FEAI?</h1>
                    <p>

                        FEAI has been applied in various areas such as mental health, education, recruitment, and employment, 
                        significantly impacting the public's daily life. 
                        We will not showcase all types of Emotion AI on the website.

                        <strong className="highlight"> Instead, this website aims to explore the fundamental emotion classification in FEAI.</strong>
                    </p>
                    </Row>
                </Container>
                <Container style={{width:'90%'}}>
                    <Row>
                    <h1 className="subtitle">How does FEAI work?</h1>
                    <p>
                        FEAI analyzes images of people’s faces. The process is as follows:
                    </p>
                    <Col style={{textAlign:'center'}}>
                    <img className="img-studytwo"style={{width: "70%"}} src={icon_two} alt="icon_two" />
                    </Col>
                    </Row>
                </Container>
                <br /><br />
                <Container style={{width:'90%'}}>
                    <h1 className="subtitle">How do computer scientists build an FEAI system?</h1>
                    <br />
                    <Row style={{width: "90%", margin: "0 auto",textAlign: "center", justifyContent: "center" }}>
                        <Col >
                        <h4>STEP ONE</h4>
                        <img src={icon_step_one} alt="icon_step_one" />
                        <p className="img-note">Choose the <strong className="highlight">Dataset</strong> </p></Col>
                        <Col>
                        <h4>STEP TWO</h4>
                        <img src={icon_step_two} alt="icon_step_one" />
                        <p className="img-note">Choose the <strong className="highlight">Model</strong></p></Col>
                        <Col>
                        <h4>STEP THREE</h4>
                        <img src={icon_step_three} alt="icon_step_one" />
                        <p className="img-note"><strong className="highlight">Train</strong> the Model</p></Col>
                        <Col>
                        <h4>STEP FOUR</h4>
                        <img src={icon_step_four} alt="icon_step_one" />
                        <p className="img-note">Highest <strong className="highlight">accuracy</strong></p></Col>
                    </Row>
                    <br />
                    <Row>
                    <table className="study-steps-table">
                        <thead>
                            <tr>
                                <th>Key Words</th>
                                <th>Explanation</th>
                            </tr>
                        </thead>
                        <tbody>
                                <tr >
                                    <td>Dataset</td>
                                    <td>The dataset is the material for the machine to learn, 
                                        like textbooks. It includes photos of human faces that are labeled with the categories of emotions.</td>   
                                </tr>
                                <tr>
                                    <td> Model </td>
                                    <td>The model, a smart tool, 
                                        learns from dataset to classify emotions.</td>
                                </tr>
                                <tr>
                                    <td>Training</td>
                                    <td>Training is the process that engineers use to teach the model 
                                        to recognize emotions.</td>
                                </tr>
                                <tr>
                                    <td>Accuracy</td>
                                    <td>
                                    The accuracy of FEAI refers to the percentage of AI predictions that correctly match the labeled emotions in the dataset.
                                    </td>
                                </tr>
                        </tbody>
                    </table>      
                    </Row>
                    <Row>
                    <details>
                    <summary className="detail"> Read More (Optional) </summary>
                    <p>Here are some supplemental materials of the model we use if you'd like to learn more.  You do <strong>not</strong> need to read this section. 
                    The table below contains links to a comprehensive and professional introduction to the technology, including many technical terms. 
                    Feel free to explore it if you're interested.</p>
                    <table className="summary-table" >
                        <thead>
                        <tr>
                            <th>Model</th>
                            <th>Dataset</th>
                            <th>Accuracy</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td><a href="https://arxiv.org/abs/1512.03385" target="_blank">ResNet-50</a></td>
                            <td><a href="http://mohammadmahoor.com/affectnet/" target="_blank">AffectNet</a></td>
                            <td>85%</td>

                        </tr>
                        </tbody>
                    </table>
                    </details>
                    </Row>
                </Container>
                <br />
                <Container style={{width:"90%"}}>
                    <h1 className="subtitle">Dataset for FEAI</h1>
                    <br />
                    <Row>
                        <Col className="d-flex flex-column align-items-center">
                            <div style={{width:"90%",justifyContent:"center", display:"flex"}}>
                            <figure>
                            <img src={affectnet_sample} alt="" style={{width:"100%"}}/>
                            <figcaption style={{textAlign:"center", fontSize:"medium", fontWeight:"bold"}}>Figure 1</figcaption>
                            </figure>
                            </div>
                            <div style={{ width: '100%' }}>
                            <PieChart width={500} height={500}>
                                <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                outerRadius={130}
                                fill="#8884d8"
                                dataKey="value"
                                label={renderCustomLabel}
                                labelLine={false}
                                >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                                </Pie>
                                <Tooltip /> 
                                <Legend layout="vertical" 
                                        verticalAlign="middle" 
                                        align="right" 
                                        wrapperStyle={{ fontSize: '12px', color: '#000' }}  />
                            </PieChart>
                            </div>
                        </Col>
                        <Col >
                            <div style={{marginLeft:"10%"}}>
                            <p> We use <strong>AffectNet</strong> <strong className="highlight">Dataset</strong> to 
                            <strong className="highlight"> train </strong> our <strong className="highlight">model</strong>!</p>

                            <p>
                            The AffectNet dataset is one of the most widely used datasets for training FEAI which 
                            contains more than 1,000,000 facial images from the Internet by querying three major search engines using 1250 emotion
                            related keywords in six different languages. About half of the retrieved images were manually annotated for the
                            presence of eight discrete emotions categories (see <strong>Figure 1</strong>). 
                            </p>
                            </div>
                            <div style={{marginLeft:"10%"}}>
                            <p>
                            The dataset includes seven emotion categories: <strong>surprise, sadness, happiness, fear, disgust, anger, contempt, and neutral.</strong>
                            </p>
                            <p>
                            Each category typically contains a different amount of data. 
                            The distribution of emotions in the dataset is shown in the diagram. 
                            </p>
                            <p>
                            Data quality is crucial for a model’s performance, 
                            as the quantity of data in each category can impact how well the model performs on this category.
                            </p>
                            </div>
                        </Col>
                    </Row>
                </Container>

                <Container style={{width:"90%"}}>
                    <h1 className="subtitle">Explainable Artificial Intelligence </h1>
                    <p>We provide two Explainable AI <strong>(XAI)</strong> visualizations to illustrate how FEAI recognizes human emotions based on facial expressions. </p> 

                    
                    <Row>
                        <Col>
                            <img style={{width: "100%"}} src={gradcam_sample} alt="gradcam_sample" />
                            <p>Method One highlights the areas that the model generally focuses on, with clearer regions indicating higher attention 
                                and blurrier, darker areas indicating lower attention.</p>
                        </Col>
                        <Col>
                            <img style={{width: "100%"}} src={guided_gradcam_sample} alt="guided_gradcam_sample" />
                            <p>Method Two shows higher color saturation outlining the specific regions of interest.</p>
                        </Col>
                    </Row>

                </Container>


                <Container style={{width:"90%"}}>
                <details>
                <summary className="detail">Read More (Optional)</summary>
                <p>Here are some supplemental materials of the XAI we use if you'd like to learn more.  You do <strong>not</strong> need to read this section. 
                    The table below contains links to a comprehensive and professional introduction to the technology, including many technical terms. 
                    Feel free to explore it if you're interested.</p>
                    <table className="summary-table" >
                        <thead>
                        <tr>
                            <th>Method One</th>
                            <td><a href="https://arxiv.org/abs/1610.02391" target="_blank">Grad-CAM</a></td>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <th>Method Two</th>
                            <td><a href="https://arxiv.org/abs/1611.07450" target="_blank">Guided Grad-CAM</a></td>

                        </tr>
                        </tbody>
                    </table>
                </details>

                    {/* <h1 className="subtitle">Supplement</h1>
                    <p>Here are some supplemental materials of the AI we use if you'd like to learn more.  You do <strong style={{color:"red"}}>NOT</strong> need to read this section. 
                    The table below provides a professional and detailed introduction to the technology, including many technical terms. 
                    Feel free to explore it if you're interested.
                    </p>
                    <table className="summary-table">
                        <thead>
                            <tr>
                                <th>Model</th>
                                <th>Database</th>
                                <th>Accuracy</th>
                                <th>Explainable AI (XAI)</th>
                            </tr>
                        </thead>
                        <tbody>
                                <tr >
                                    <td> <a href="https://arxiv.org/abs/1512.03385" target="_blank">ResNet-50</a></td>
                                    <td> <a href="http://mohammadmahoor.com/affectnet/" target="_blank">AffectNet</a> </td>
                                    <td>85%</td>
                                    <td><a href="https://arxiv.org/abs/1610.02391" target="_blank">Grad-CAM</a>; 
                                    <a href="https://arxiv.org/abs/1611.07450" target="_blank"> Guided Grad-CAM</a></td>
                                </tr>

                        </tbody>
                    </table>   */}
                </Container>
                <Container style={{width:"90%"}}>
                    <p className="highlight sentence" style={{fontWeight:"bold"}}>
                    Now, please feel free to explore the FEAI! You have <span className="highlight">20 mins</span> to do the exploration!
                    </p>

                </Container>
            </Row>
        </Container>
    );
};