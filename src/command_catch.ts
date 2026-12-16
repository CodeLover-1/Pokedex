import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    throw new Error("Please provide a Pokemon name.");
  }

  const pokemonName = args[0];

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

  const catchChance = 1 - pokemon.base_experience / 1000;

  if (Math.random() > catchChance) {
    console.log(`${pokemon.name} escaped!`);
    return;
  }

  console.log(`${pokemon.name} was caught!`);

  state.pokedex[pokemon.name] = pokemon;
}