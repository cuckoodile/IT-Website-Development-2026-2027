import { useCallback, useEffect, useState } from "react";
import PokemonListAPI from "../api/PokemonListAPI";
import PokemonRetrieveAPI from "../api/PokemonRetrieveAPI";
import PokemonCard from "../components/PokemonCard";
import PokemonModal from "../components/PokemonModal";

const PAGE_SIZE = 24;

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  // The list endpoint only returns names, so each batch is followed by
  // one detail request per Pokémon to get its image, types, and stats.
  const load = async (offset) => {
    setLoading(true);
    setError("");

    try {
      const list = await PokemonListAPI(PAGE_SIZE, offset);

      const details = await Promise.all(list.results.map((p) => PokemonRetrieveAPI(p.name)));
      setTotal(list.count);
      setPokemons((prev) => {
        const seen = new Set(prev.map((p) => p.id));
        return [...prev, ...details.filter((d) => !seen.has(d.id))];
      });
    } catch {
      setError("Couldn’t load Pokémon. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(0);
  }, []);

  const closeModal = useCallback(() => setSelected(null), []);

  const canLoadMore = pokemons.length < total || (error && pokemons.length === 0);

  return (
    <>
      <div className="mb-6 flex items-end justify-between">
        <h1 className="text-2xl font-extrabold">All Pokémon</h1>
        {total > 0 && (
          <p className="text-sm text-slate-500">
            Showing {pokemons.length} of {total}
          </p>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {pokemons.map((pokemon) => (
          <li key={pokemon.id}>
            <PokemonCard pokemon={pokemon} onSelect={setSelected} />
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">
          {error}
        </p>
      )}

      <div className="mt-8 text-center">
        {loading && <p className="text-slate-500">Loading Pokémon…</p>}
        {!loading && canLoadMore && (
          <button
            type="button"
            onClick={() => load(pokemons.length)}
            className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {error ? "Try again" : "Load more"}
          </button>
        )}
      </div>

      {selected && <PokemonModal pokemon={selected} onClose={closeModal} />}
    </>
  );
}
