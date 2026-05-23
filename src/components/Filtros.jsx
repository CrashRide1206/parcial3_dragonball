import { useCharacters } from '../context/PersonajeContext';

export default function Filters() {
  const {
    search,
    setSearch,
    race,
    setRace,
    sortBy,
    setSortBy,
    races,
  } = useCharacters();

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por nombre"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={race}
          onChange={(e) => setRace(e.target.value)}
        >
          <option value="">Todas las razas</option>
          {races.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name">Ordenar por nombre</option>
          <option value="power">Ordenar por poder</option>
        </select>
      </div>
    </div>
  );
}