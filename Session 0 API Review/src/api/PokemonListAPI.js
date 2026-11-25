import BASE_URL from "./config.js";

export default async function PokemonListAPI(limit = 24, offset = 0) {
  // offset is 0 since offset is exclusive (exclusive means, it will exclude the given offsetvalue)

  // Request the fetch (promise state: rejected (failed), pending (idle), fulfilled (succes))

  // state: pending (idle, and loading)
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
  );

console.log('response ', response)

// state: rejected (failed, or error)
  if (!response.ok) throw new Error("Failed to fetch the Pokémon list");

// state: fulfilled (success)
  return response.json();
}

PokemonListAPI()