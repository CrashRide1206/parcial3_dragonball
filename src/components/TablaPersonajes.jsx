// src/components/TablaPersonajes.jsx

import { useCharacterContext } from '../context/PersonajeContext';

export default function TablaPersonajes() {
  const {
    paginatedCharacters = [],
    loading,
    setSelectedCharacter,
  } = useCharacterContext();

  if (loading) {
    return <p className="text-center">Cargando personajes...</p>;
  }

  return (
    <div className="row g-4">
      {paginatedCharacters.length > 0 ? (
        paginatedCharacters.map((character) => (
          <div className="col-md-6 col-lg-4 col-xl-3" key={character.id}>
            <div className="card h-100 shadow-sm border-0">
              <img
                src={character.image}
                alt={character.name}
                className="card-img-top p-3"
                style={{
                  height: '300px',
                  objectFit: 'contain',
                  backgroundColor: '#f8f9fa',
                }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold text-center">
                  {character.name}
                </h5>

                <p className="mb-1">
                  <strong>Raza:</strong> {character.race}
                </p>

                <p className="mb-1">
                  <strong>Género:</strong> {character.gender}
                </p>

                <p className="mb-3">
                  <strong>Ki Máximo:</strong> {character.maxKi}
                </p>

                <button
                  className="btn btn-primary mt-auto"
                  onClick={() => setSelectedCharacter(character)}
                >
                  Ver detalles
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-12 text-center">
          <p>No se encontraron personajes.</p>
        </div>
      )}
    </div>
  );
}