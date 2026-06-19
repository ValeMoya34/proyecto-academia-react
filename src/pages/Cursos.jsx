import { useState } from "react";
import { Col, Container, Form, Row } from "react-bootstrap";
import CursoCard from "../components/CursoCard";

const cursos = [
  {
    id: 1,
    titulo: "React desde cero",
    categoria: "Frontend",
    precio: 18000,
    nivel: "Inicial",
    cupos: 80,
    descripcion: "Aprendé componentes, props, estado y eventos.",
  },
  {
    id: 2,
    titulo: "Node.js práctico",
    categoria: "Backend",
    precio: 22000,
    nivel: "Intermedio",
    cupos: 60,
    descripcion: "Creá APIs simples usando Express y JavaScript.",
  },
  {
    id: 3,
    titulo: "MongoDB para proyectos web",
    categoria: "Base de datos",
    precio: 20000,
    nivel: "Intermedio",
    cupos: 45,
    descripcion: "Modelá y consultá datos para aplicaciones reales.",
  },
  {
    id: 4,
    titulo: "Diseño web con Bootstrap",
    categoria: "Diseño UI",
    precio: 15000,
    nivel: "Inicial",
    cupos: 90,
    descripcion: "Armá interfaces modernas y responsive rápidamente.",
  },
];

function Cursos() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");

  const cursosFiltrados = cursos.filter((curso) => {
    const coincideNombre = curso.titulo
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoria === "Todas" || curso.categoria === categoria;

    return coincideNombre && coincideCategoria;
  });

  return (
    <Container className="py-5">
      <div className="mb-4">
        <h1 className="fw-bold">Cursos disponibles</h1>
        <p className="lead text-secondary">
          Seleccioná los cursos que quieras sumar a tu inscripción.
        </p>
      </div>

      <Row className="mb-4 g-3">
        <Col md={8}>
          <Form.Control
            type="text"
            placeholder="Buscar curso por nombre"
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
          />
        </Col>
        <Col md={4}>
          <Form.Select
            value={categoria}
            onChange={(evento) => setCategoria(evento.target.value)}
          >
            <option value="Todas">Todas las categorías</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Base de datos">Base de datos</option>
            <option value="Diseño UI">Diseño UI</option>
          </Form.Select>
        </Col>
      </Row>

      <Row className="g-4">
        {cursosFiltrados.map((curso) => (
          <Col md={6} xl={3} key={curso.id}>
            <CursoCard curso={curso} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Cursos;
