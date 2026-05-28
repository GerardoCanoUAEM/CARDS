import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from './Card';

// Importación de tus imágenes reales desde la carpeta assets
import csharpImg from '../assets/csharp.png';
import pythonImg from '../assets/phython.png'; // Respetando que se llama 'phython' en tus archivos
import javaImg from '../assets/java.png';

function Cards() {
  // El array con la información exacta de tu ejemplo
  const cursos = [
    { 
      id: 1, 
      title: "Curso de C", 
      instructor: "B. Samuel Lopez Razo", 
      price: "$1200", 
      img: csharpImg 
    },
    { 
      id: 2, 
      title: "Curso de Python", 
      instructor: "Dr. Angelica Nuñez", 
      price: "$1100", 
      img: pythonImg 
    },
    { 
      id: 3, 
      title: "Curso de Java", 
      instructor: "Mtro. Victor De la O", 
      price: "$1500", 
      img: javaImg 
    }
  ];

  return (
    <Container className="my-5">
      <Row className="justify-content-center g-4">
        {cursos.map((curso) => (
          <Col key={curso.id} xs={12} sm={6} md={4} className="d-flex justify-content-center">
            <Card 
              title={curso.title} 
              instructor={curso.instructor} 
              price={curso.price} 
              imageSrc={curso.img} 
            />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cards;