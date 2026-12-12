export interface Pokemon {
  id: number;
  name: string;
  sprite: string;
}

interface ApiResult {
  url: string;
  name: string;
}

interface PokemonListResponse {
  results: ApiResult[];
}

function toPokemon(apiResult: ApiResult): Pokemon {
  const id = parseInt(apiResult.url.split("/")[6]);

  return {
    id,
    name: apiResult.name,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
  };
}

export async function fetchPokemonList(): Promise<Pokemon[]> {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");

  if (!response.ok) {
    throw new Error(`HTTP error ! Statut : ${response.status}`);
  }

  const data: PokemonListResponse = await response.json();
  return data.results.map(toPokemon);
}

export function filterByName(query: string, pokemons: Pokemon[]): Pokemon[] {
  return pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(query.toLowerCase()),
  );
}
