import { useCharacters } from '../context/PersonajeContext';

export default function CharacterModal() {
  const { selectedCharacter, setSelectedCharacter } = useCharacters();

  if (!selectedCharacter) return null;

  return (
    <div
      className="modal fade show d-block"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{selectedCharacter.name}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={() => setSelectedCharacter(null)}
            ></button>
          </div>

          <div className="modal-body row">
            <div className="col-md-4 text-center">
              <img
                src={selectedCharacter.image}
                alt={selectedCharacter.name}
                className="img-fluid"
              />
            </div>

            <div className="col-md-8">
              <p><strong>Raza:</strong> {selectedCharacter.race}</p>
              <p><strong>Género:</strong> {selectedCharacter.gender}</p>
              <p><strong>Ki:</strong> {selectedCharacter.ki}</p>
              <p><strong>Ki Máximo:</strong> {selectedCharacter.maxKi}</p>
              <p><strong>Afiliación:</strong> {selectedCharacter.affiliation}</p>
              <p><strong>Descripción:</strong> {selectedCharacter.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}