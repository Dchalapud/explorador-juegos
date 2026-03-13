export const httpClient = async (endpoint) => {

  const response = await fetch(`https://www.freetogame.com/api${endpoint}`);

  if (!response.ok) {
    throw new Error("Error en la petición");
  }

  const data = await response.json();

  return data;
};