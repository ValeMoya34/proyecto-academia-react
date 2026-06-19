import { Badge, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import useInscripcionesStore from "../store/useInscripcionesStore";

function Header() {
  const cantidad = useInscripcionesStore(
    (state) => state.inscripciones.length,
  );

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          Academia React
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navegacion-principal" />
        <Navbar.Collapse id="navegacion-principal">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={NavLink} to="/" end>
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/cursos">
              Cursos
            </Nav.Link>
            <Nav.Link as={NavLink} to="/inscripciones">
              Mis inscripciones <Badge bg="primary">{cantidad}</Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
