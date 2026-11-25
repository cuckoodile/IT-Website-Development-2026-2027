import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-2 text-slate-500">That page doesn’t exist in the Pokédex.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
      >
        Back to all Pokémon
      </Link>
    </div>
  );
}
