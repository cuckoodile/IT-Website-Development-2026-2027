import BASE_URL from "./config";

export default async function PokemonRetrieveAPI(nameOrId) {
  const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
  if (!response.ok) throw new Error(`Failed to fetch ${nameOrId}`);
  return response.json();
}
