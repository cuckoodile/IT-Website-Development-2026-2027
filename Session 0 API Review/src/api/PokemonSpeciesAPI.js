import BASE_URL from "./config";

export default async function PokemonSpeciesAPI(nameOrId) {
  const response = await fetch(`${BASE_URL}/pokemon-species/${nameOrId}`);
  if (!response.ok) throw new Error(`Failed to fetch species ${nameOrId}`);
  return response.json();
}
