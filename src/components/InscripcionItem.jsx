import { Button, Card } from "react-bootstrap";
import useInscripcionesStore from "../store/useInscripcionesStore";

function InscripcionItem({ curso, indice }) {
  const quitarCurso = useInscripcionesStore((state) => state.quitarCurso);

  return (
    <Card className="border-0 shadow-sm mb-3">
      <Card.Body className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
        <div>
          <h5 className="mb-1">{curso.titulo}</h5>
          <span className="text-secondary">
            {curso.categoria} · ${curso.precio}
          </span>
        </div>
        <Button
          variant="outline-danger"
          onClick={() => quitarCurso(indice)}
        >
          Quitar
        </Button>
      </Card.Body>
    </Card>
  );
}

export default InscripcionItem;
