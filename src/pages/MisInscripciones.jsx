import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import InscripcionItem from "../components/InscripcionItem";
import useInscripcionesStore from "../store/useInscripcionesStore";

function MisInscripciones() {
  const inscripciones = useInscripcionesStore((state) => state.inscripciones);
  const vaciarInscripciones = useInscripcionesStore(
    (state) => state.vaciarInscripciones,
  );
  const total = inscripciones.reduce(
    (acumulador, curso) => acumulador + curso.precio,
    0,
  );

  return (
    <Container className="py-5">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h1 className="fw-bold mb-1">Mis inscripciones</h1>
          <p className="text-secondary mb-0">
            Revisá los cursos seleccionados antes de continuar.
          </p>
        </div>
        {inscripciones.length > 0 && (
          <Button variant="outline-danger" onClick={vaciarInscripciones}>
            Vaciar lista
          </Button>
        )}
      </div>

      {inscripciones.length === 0 ? (
        <div className="empty-state text-center p-5">
          <h2>Todavía no seleccionaste cursos</h2>
          <p className="text-secondary mb-4">
            Explorá la propuesta académica y elegí por dónde empezar.
          </p>
          <Button as={Link} to="/cursos">
            Ver cursos
          </Button>
        </div>
      ) : (
        <>
          {inscripciones.map((curso, indice) => (
            <InscripcionItem
              key={`${curso.id}-${indice}`}
              curso={curso}
              indice={indice}
            />
          ))}

          <Card className="border-0 shadow-sm mt-4">
            <Card.Body className="d-flex justify-content-between align-items-center p-4">
              <span className="fs-5">Total a pagar</span>
              <strong className="price fs-3">${total}</strong>
            </Card.Body>
          </Card>
        </>
      )}
    </Container>
  );
}

export default MisInscripciones;
