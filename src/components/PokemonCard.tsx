import type { Pokemon } from "@/lib/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <div className="card">
      <p className="id">{pokemon.id}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sprite" src={pokemon.sprite} alt={pokemon.name} />
      <h2 className="name">{pokemon.name}</h2>
    </div>
  );
}
