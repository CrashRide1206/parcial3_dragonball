// Y asegúrate de que en api.js tengas esto:

const BASE_URL = 'https://dragonball-api.com/api';

export const getCharacters = async () => {
  const response = await fetch(`${BASE_URL}/characters?limit=100`);
  const data = await response.json();
  return data; // Retorna todo el objeto, no data.items
};