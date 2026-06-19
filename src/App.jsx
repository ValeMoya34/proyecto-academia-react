import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Cursos from "./pages/Cursos";
import Inicio from "./pages/Inicio";
import MisInscripciones from "./pages/MisInscripciones";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/inscripciones" element={<MisInscripciones />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
