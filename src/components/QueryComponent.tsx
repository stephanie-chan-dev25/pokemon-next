interface QueryComponentProps {
  onQueryChange: (query: string) => void;
}

export default function QueryComponent({ onQueryChange }: QueryComponentProps) {
  return (
    <input
      type="search"
      placeholder="Rechercher un Pokémon"
      onChange={(event) => onQueryChange(event.target.value)}
    />
  );
}
