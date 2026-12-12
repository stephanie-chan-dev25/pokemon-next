"use client";

import { useEffect, useState } from "react";
import MainPageComponent from "@/components/MainPageComponent";
import { fetchPokemonList, type Pokemon } from "@/lib/pokemon";

export default function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPokemons() {
      try {
        setPokemons(await fetchPokemonList());
      } catch (error) {
        console.error("Erreur :", error);
        setPokemons([]);
      } finally {
        setLoading(false);
      }
    }

    loadPokemons();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="loading-image"
          src="/Disk@1x-1.0s-200px-200px.gif"
          alt="Chargement"
        />
      </div>
    );
  }

  return <MainPageComponent pokemons={pokemons} />;
}
