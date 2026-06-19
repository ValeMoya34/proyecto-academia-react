import { Badge, Button, Card, ProgressBar } from "react-bootstrap";
import useInscripcionesStore from "../store/useInscripcionesStore";

function CursoCard({ curso }) {
  const agregarCurso = useInscripcionesStore((state) => state.agregarCurso);
  const estaInscripto = useInscripcionesStore((state) =>
    state.inscripciones.some((inscripcion) => inscripcion.id === curso.id),
  );

  return (
    <Card className="course-card h-100 shadow-sm">
      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex justify-content-between gap-2 mb-3">
          <Badge bg="secondary">{curso.categoria}</Badge>
          <Badge bg="info" text="dark">{curso.nivel}</Badge>
        </div>

        <Card.Title>{curso.titulo}</Card.Title>
        <Card.Text className="text-secondary">{curso.descripcion}</Card.Text>

        <div className="mt-auto mb-3">
          <div className="d-flex justify-content-between mb-1">
            <small className="text-secondary">Cupos disponibles</small>
            <small>{curso.cupos}%</small>
          </div>
          <ProgressBar now={curso.cupos} aria-label="Cupos disponibles" />
        </div>

        <h4 className="price mb-3">${curso.precio}</h4>
        <Button
          variant={estaInscripto ? "secondary" : "primary"}
          disabled={estaInscripto}
          onClick={() => agregarCurso(curso)}
        >
          {estaInscripto ? "Ya estás inscripto" : "Inscribirme"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default CursoCard;
