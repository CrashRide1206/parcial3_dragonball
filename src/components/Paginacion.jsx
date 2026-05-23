import { useCharacters } from '../context/PersonajeContext';

export default function Pagination() {
  const { currentPage, setCurrentPage, totalPages } = useCharacters();

  if (totalPages <= 1) return null;

  return (
    <div className="d-flex justify-content-center mt-4 gap-2">
      <button
        className="btn btn-outline-secondary"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Anterior
      </button>

      <span className="align-self-center">
        Página {currentPage} de {totalPages}
      </span>

      <button
        className="btn btn-outline-secondary"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Siguiente
      </button>
    </div>
  );
}