export interface Pokemon {
  id: number;
  name: string;
  sprite: string;
}

export interface PokemonDetail extends Pokemon {
  height: number;
  weight: number;
  types: string[];
  abilities: string[];
  stats: {
    name: string;
    value: number;
  }[];
}

interface ApiResult {
  url: string;
  name: string;
}

interface PokemonListResponse {
  results: ApiResult[];
}

interface PokemonDetailResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string }; is_hidden: boolean }[];
  stats: { base_stat: number; stat: { name: string } }[];
}

function toPokemon(apiResult: ApiResult): Pokemon {
  const id = Number(apiResult.url.split("/").filter(Boolean).pop());

  return {
    id,
    name: apiResult.name,
    sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
  };
}

export async function fetchPokemonList(): Promise<Pokemon[]> {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100", {
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error(`Pokemon API error: ${response.status}`);
  }

  const data: PokemonListResponse = await response.json();
  return data.results.map(toPokemon);
}

export async function fetchPokemonDetail(id: number): Promise<PokemonDetail> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    next: { revalidate: 86400 },
  });

  if (!response.ok) {
    throw new Error(`Unable to load Pokemon ${id}`);
  }

  const data: PokemonDetailResponse = await response.json();

  return {
    id: data.id,
    name: data.name,
    sprite:
      data.sprites.other["official-artwork"].front_default,
    height: data.height,
    weight: data.weight,
    types: data.types.map(({ type }) => type.name),
    abilities: data.abilities
      .filter(({ is_hidden }) => !is_hidden)
      .map(({ ability }) => ability.name),
    stats: data.stats.map(({ base_stat, stat }) => ({
      name: stat.name,
      value: base_stat,
    })),
  };
}

export function filterByName(query: string, pokemons: Pokemon[]): Pokemon[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("en-US");

  return pokemons.filter((pokemon) =>
    pokemon.name.toLocaleLowerCase("en-US").includes(normalizedQuery),
  );
}
