import { create } from "zustand";

const useInscripcionesStore = create((set) => ({
  inscripciones: [],

  agregarCurso: (curso) =>
    set((state) => {
      const cursoRepetido = state.inscripciones.some(
        (inscripcion) => inscripcion.id === curso.id,
      );

      if (cursoRepetido) {
        return state;
      }

      return {
        inscripciones: [...state.inscripciones, curso],
      };
    }),

  quitarCurso: (indiceCurso) =>
    set((state) => ({
      inscripciones: state.inscripciones.filter(
        (curso, indice) => indice !== indiceCurso,
      ),
    })),

  vaciarInscripciones: () => set({ inscripciones: [] }),
}));

export default useInscripcionesStore;
