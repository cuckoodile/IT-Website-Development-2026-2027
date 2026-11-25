import typeColors from "../utils/typeColors";
import TypeBadge from "./TypeBadge";

export default function PokemonCard({ pokemon, onSelect }) {
  const image =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.front_default;
  const mainColor = typeColors[pokemon.types[0]?.type.name] || "#9AA0A6";

  return (
    <button
      type="button"
      onClick={() => onSelect(pokemon)}
      aria-label={`Open details for ${pokemon.name}`}
      className="group w-full overflow-hidden rounded-2xl border border-slate-900/10 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{ backgroundColor: mainColor + "30" }}
      >
        <span
          aria-hidden="true"
          className="absolute -right-1 top-0 text-7xl font-extrabold leading-none"
          style={{ color: mainColor + "55" }}
        >
          {String(pokemon.id).padStart(3, "0")}
        </span>
        {image ? (
          <img
            src={image}
            alt={pokemon.name}
            loading="lazy"
            className="relative h-36 w-36 object-contain transition-transform group-hover:scale-110"
          />
        ) : (
          <span className="relative text-sm text-slate-500">No image</span>
        )}
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold capitalize">{pokemon.name}</h2>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {pokemon.types.map((t) => (
            <li key={t.type.name}>
              <TypeBadge type={t.type.name} />
            </li>
          ))}
        </ul>
      </div>
    </button>
  );
}
