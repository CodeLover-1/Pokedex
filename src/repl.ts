import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const trimmed = input.trim().toLowerCase();

  if (trimmed === "") {
    return [];
  }

  return trimmed.split(/\s+/);
}

export async function startREPL(state: State): Promise<void> {
  const { readline, commands } = state;

  readline.prompt();

  readline.on("line", async (input) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      readline.prompt();
      return;
    }

    const commandName = words[0];
    const command = commands[commandName];

    if (!command) {
      console.log("Unknown command");
      readline.prompt();
      return;
    }

    try {
      await command.callback(state, ...words.slice(1));
    } catch (error) {
      console.error("Error:", error);
    }

    readline.prompt();
  });
}