"use client";

import { useEffect, useState } from "react";
import QueryComponent from "./QueryComponent";
import PokemonCard from "./PokemonCard";
import {
  fetchPokemonDetail,
  filterByName,
  type Pokemon,
  type PokemonDetail,
} from "@/lib/pokemon";

interface MainPageComponentProps {
  pokemons: Pokemon[];
}

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
  speed: "Speed",
};

export default function MainPageComponent({ pokemons }: MainPageComponentProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PokemonDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const filteredPokemons = filterByName(query, pokemons);

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  async function openPokemon(pokemon: Pokemon) {
    setSelected(null);
    setDetailError("");
    setDetailLoading(true);

    try {
      setSelected(await fetchPokemonDetail(pokemon.id));
    } catch (error) {
      console.error("Error:", error);
      setDetailError("Unable to load this Pokemon's details.");
    } finally {
      setDetailLoading(false);
    }
  }

  function closeDetails() {
    setSelected(null);
    setDetailError("");
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="brand-block">
          <h1>Tiana Pokedex</h1>
        </div>
        <QueryComponent
          value={query}
          onQueryChange={setQuery}
          resultCount={filteredPokemons.length}
        />
      </header>

      {filteredPokemons.length > 0 ? (
        <section className="cards-container" aria-label="Pokemon list">
          {filteredPokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onSelect={openPokemon}
            />
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <span>0</span>
          <h2>No Pokemon found</h2>
          <p>Try searching another name.</p>
        </section>
      )}

      {detailLoading && (
        <div className="detail-backdrop" role="presentation">
          <div className="detail-loader" aria-live="polite">
            <div className="pokeball-loader small" />
            <p>Loading details...</p>
          </div>
        </div>
      )}

      {detailError && (
        <div className="detail-backdrop" role="alert" onMouseDown={closeDetails}>
          <div className="detail-error" onMouseDown={(event) => event.stopPropagation()}>
            <p>{detailError}</p>
            <button type="button" onClick={closeDetails}>Close</button>
          </div>
        </div>
      )}

      {selected && (
        <div
          className="detail-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pokemon-detail-title"
          onMouseDown={closeDetails}
        >
          <article
            className="pokemon-detail"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="detail-close"
              type="button"
              aria-label="Close details"
              onClick={closeDetails}
            >
              ×
            </button>

            <div className="detail-visual">
              <p className="detail-id">#{String(selected.id).padStart(3, "0")}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selected.sprite} alt={selected.name} />
              <div className="type-list">
                {selected.types.map((type) => (
                  <span key={type} className={`type-badge type-${type}`}>
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-info">
              <p className="detail-kicker">Pokemon #{selected.id}</p>
              <h2 id="pokemon-detail-title">{selected.name}</h2>

              <div className="measurements">
                <div>
                  <span>Height</span>
                  <strong>{(selected.height / 10).toLocaleString("en-US")} m</strong>
                </div>
                <div>
                  <span>Weight</span>
                  <strong>{(selected.weight / 10).toLocaleString("en-US")} kg</strong>
                </div>
              </div>

              <div className="detail-section">
                <h3>Abilities</h3>
                <div className="abilities">
                  {selected.abilities.map((ability) => (
                    <span key={ability}>{ability.replaceAll("-", " ")}</span>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h3>Base Stats</h3>
                <div className="stats-list">
                  {selected.stats.map((stat) => (
                    <div className="stat-row" key={stat.name}>
                      <span>{STAT_LABELS[stat.name] ?? stat.name}</span>
                      <div className="stat-track">
                        <div
                          className="stat-fill"
                          style={{ width: `${Math.min((stat.value / 180) * 100, 100)}%` }}
                        />
                      </div>
                      <strong>{stat.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
