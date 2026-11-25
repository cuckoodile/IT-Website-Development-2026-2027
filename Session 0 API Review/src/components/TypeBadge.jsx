import typeColors from "../utils/typeColors";

export default function TypeBadge({ type }) {
  const color = typeColors[type] || "#9AA0A6";
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize text-slate-800"
      style={{ backgroundColor: color + "40" }}
    >
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {type}
    </span>
  );
}
