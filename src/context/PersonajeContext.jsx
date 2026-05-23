// Reemplaza TODO el contenido de src/context/PersonajeContext.jsx por este código:

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getCharacters } from '../services/api';


export const useCharacters = () => useContext(PersonajeContext);

const PersonajeContext = createContext();

export const PersonajeProvider = ({ children }) => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [race, setRace] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const itemsPerPage = 10;

    

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const data = await getCharacters();

        // data.items contiene los personajes
        setCharacters(Array.isArray(data.items) ? data.items : []);
      } catch (error) {
        console.error('Error al cargar personajes:', error);
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const parseKi = (value) => {
    if (!value) return 0;

    const text = String(value).trim();

    const numberMatch = text.match(/[\d,.]+/);
    if (!numberMatch) return 0;

    const number = parseFloat(numberMatch[0].replace(/,/g, ''));

    const multipliers = {
      thousand: 1e3,
      million: 1e6,
      billion: 1e9,
      trillion: 1e12,
      quadrillion: 1e15,
      quintillion: 1e18,
      sextillion: 1e21,
      septillion: 1e24,
      octillion: 1e27,
      nonillion: 1e30,
      decillion: 1e33,
    };

    const lowerText = text.toLowerCase();

    for (const [unit, multiplier] of Object.entries(multipliers)) {
      if (lowerText.includes(unit)) {
        return number * multiplier;
      }
    }

    return number;
  };


  const filteredCharacters = useMemo(() => {
    let result = [...characters];

    if (search.trim()) {
      result = result.filter((character) =>
        character.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (race) {
      result = result.filter((character) => character.race === race);
    }

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === 'power') {
      result.sort((a, b) => parseKi(b.maxKi) - parseKi(a.maxKi));
    }

    return result;
  }, [characters, search, race, sortBy]);

  const totalPages = Math.ceil(filteredCharacters.length / itemsPerPage);

  const paginatedCharacters = filteredCharacters.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const races = [
    ...new Set(
      characters
        .map((character) => character.race)
        .filter(Boolean)
    ),
  ];

  useEffect(() => {
    setCurrentPage(1);
  }, [search, race, sortBy]);

  return (
    <PersonajeContext   .Provider
      value={{
        loading,
        characters,
        search,
        setSearch,
        race,
        setRace,
        sortBy,
        setSortBy,
        currentPage,
        setCurrentPage,
        totalPages,
        paginatedCharacters,
        races,
        selectedCharacter,
        setSelectedCharacter,
      }}
    >
      {children}
    </PersonajeContext.Provider>
  );
};

export const useCharacterContext = () => useContext(PersonajeContext);