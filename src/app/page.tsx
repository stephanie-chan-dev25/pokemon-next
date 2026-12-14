"use client";

import { useEffect, useState } from "react";
import MainPageComponent from "@/components/MainPageComponent";
import { fetchPokemonList, type Pokemon } from "@/lib/pokemon";

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPokemons() {
      try {
        setPokemons(await fetchPokemonList());
        setError("");
      } catch (loadError) {
        console.error("Error:", loadError);
        setError("Unable to load Pokemon. Check your connection and try again.");
      } finally {
        setLoading(false);
      }
    }

    loadPokemons();
  }, []);

  if (loading) {
    return (
      <main className="loading-container" aria-live="polite">
        <div className="loader" aria-label="Loading Pokemon">
          <div className="pokeball-loader" />
          <p>Loading Pokedex...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="loading-container">
        <div className="error-state">
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      </main>
    );
  }

  return <MainPageComponent pokemons={pokemons} />;
}
