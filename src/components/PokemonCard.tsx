import type { Pokemon } from "@/lib/pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
  onSelect: (pokemon: Pokemon) => void;
}

export default function PokemonCard({ pokemon, onSelect }: PokemonCardProps) {
  return (
    <button
      className="card"
      type="button"
      onClick={() => onSelect(pokemon)}
      aria-label={`View ${pokemon.name} details`}
    >
      <p className="id">#{String(pokemon.id).padStart(3, "0")}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="sprite" src={pokemon.sprite} alt="" />
      <h2 className="name">{pokemon.name}</h2>
      <span className="card-action" aria-hidden="true">View details →</span>
    </button>
  );
}
