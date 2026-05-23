import { PersonajeProvider } from './context/PersonajeContext';
import Filters from './components/Filtros';
import CharacterTable from './components/TablaPersonajes';
import Pagination from './components/Paginacion';
import CharacterModal from './components/ModalPersonaje';

function App() {
  return (
    <PersonajeProvider>
      <div className="container py-4">
        <h1 className="text-center mb-4">🐉 Dragon Ball Characters</h1>

        <Filters />
        <CharacterTable />
        <Pagination />
        <CharacterModal />
      </div>
    </PersonajeProvider>
  );
}

export default App;