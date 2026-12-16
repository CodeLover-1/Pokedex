import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "HELLO",
    expected: ["hello"],
  },
  {
    input: "  hello   world   test  ",
    expected: ["hello", "world", "test"],
  },
  {
    input: "vitest is awesome",
    expected: ["vitest", "is", "awesome"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toEqual(expected);
  });
});