import { Link, Outlet } from "react-router";

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-red-600 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 sm:px-6">
          <span
            aria-hidden="true"
            className="h-11 w-11 shrink-0 rounded-full border-4 border-white bg-sky-400 shadow-[inset_0_-6px_10px_rgba(0,0,0,0.25)]"
          />
          <Link to="/" className="text-3xl font-extrabold tracking-tight">
            Pokédex
          </Link>
          <p className="ml-auto hidden text-sm text-red-100 sm:block">
            Browse Pokémon and tap a card for the full entry
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="pb-8 text-center text-sm text-slate-500">
        Data from{" "}
        <a
          href="https://pokeapi.co"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-slate-900"
        >
          PokéAPI
        </a>
      </footer>
    </div>
  );
}
