"use client";

import { useState } from "react";
import QueryComponent from "./QueryComponent";
import PokemonCard from "./PokemonCard";
import { filterByName, type Pokemon } from "@/lib/pokemon";

interface MainPageComponentProps {
  pokemons: Pokemon[];
}

export default function MainPageComponent({ pokemons }: MainPageComponentProps) {
  const [query, setQuery] = useState("");
  const filteredPokemons = filterByName(query, pokemons);

  return (
    <>
      <QueryComponent onQueryChange={setQuery} />
      <h1>Pokemons</h1>
      <div className="cards-container">
        {filteredPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </>
  );
}
