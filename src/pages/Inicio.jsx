import { Badge, Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Inicio() {
  return (
    <Container className="py-5">
      <Card className="inicio-card border-0 shadow-sm">
        <Card.Body className="p-4 p-md-5">
          <Badge bg="primary" className="mb-3">
            Cursos online
          </Badge>
          <h1 className="fw-bold">Academia React</h1>
          <p className="lead text-secondary mb-4">
            Elegí cursos, armá tu inscripción y seguí aprendiendo programación.
          </p>

          <div className="d-flex flex-wrap gap-2 mb-4">
            <Badge bg="light" text="dark" className="p-2">
              Distintos niveles
            </Badge>
            <Badge bg="light" text="dark" className="p-2">
              Aprendé a tu ritmo
            </Badge>
          </div>

          <Button as={Link} to="/cursos">
            Ver cursos disponibles
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Inicio;
