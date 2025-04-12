import { Container, Row } from "react-bootstrap";
import resnet50_architecture from "../../images/resnet50_architecture.png";

export default function ResNet50ArchitectureTooltip(){
    return (
        <Container>
            <Row>
                <h2>ResNet50</h2>
            </Row>
            <Row>
                <img style={{width: "100%"}} src={resnet50_architecture} alt="resnet50_architecture" />
            </Row>
            <p><strong>ResNet-50 is CNN architecture that belongs to the ResNet (Residual Networks) family, a series of models designed to address the challenges associated with training deep neural networks. ResNet-50 is renowned for its depth and efficiency in image classification tasks. ResNet architectures come in various depths, such as ResNet-18, ResNet-32, and so forth, with ResNet-50 being a mid-sized variant.</strong></p>
        </Container>
    );
};