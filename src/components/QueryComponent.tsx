interface QueryComponentProps {
  value: string;
  onQueryChange: (query: string) => void;
  resultCount: number;
}

export default function QueryComponent({
  value,
  onQueryChange,
  resultCount,
}: QueryComponentProps) {
  return (
    <div className="search-wrap">
      <label htmlFor="pokemon-search">Search Pokemon</label>
      <div className="search-control">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="m21 21-4.35-4.35m1.35-5.15A6.5 6.5 0 1 1 5 11.5a6.5 6.5 0 0 1 13 0Z" />
        </svg>
        <input
          id="pokemon-search"
          type="search"
          value={value}
          placeholder="Search by name..."
          autoComplete="off"
          onChange={(event) => onQueryChange(event.target.value)}
        />
        {value && (
          <button
            type="button"
            className="search-clear"
            aria-label="Clear search"
            onClick={() => onQueryChange("")}
          >
            ×
          </button>
        )}
      </div>
      <p className="result-count" aria-live="polite">
        {resultCount} Pokemon{resultCount === 1 ? "" : "s"}
      </p>
    </div>
  );
}
