import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("adds and retrieves a value", () => {
    const cache = new Cache(1000);

    try {
      cache.add("name", "Pikachu");

      expect(cache.get<string>("name")).toBe("Pikachu");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("returns undefined for a missing key", () => {
    const cache = new Cache(1000);

    try {
      expect(cache.get<string>("missing")).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });

  test("replaces an existing value", () => {
    const cache = new Cache(1000);

    try {
      cache.add("pokemon", "Charmander");
      cache.add("pokemon", "Bulbasaur");

      expect(cache.get<string>("pokemon")).toBe("Bulbasaur");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("keeps different keys separate", () => {
    const cache = new Cache(1000);

    try {
      cache.add("first", "Pikachu");
      cache.add("second", "Charmander");

      expect(cache.get<string>("first")).toBe("Pikachu");
      expect(cache.get<string>("second")).toBe("Charmander");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("keeps fresh entries available", () => {
    const cache = new Cache(1000);

    try {
      cache.add("pokemon", "Pikachu");

      expect(cache.get<string>("pokemon")).toBe("Pikachu");
    } finally {
      cache.stopReapLoop();
    }
  });

  test("removes old entries", async () => {
    const cache = new Cache(50);

    try {
      cache.add("pokemon", "Pikachu");

      await expect.poll(
        () => cache.get<string>("pokemon"),
        { timeout: 1000 },
      ).toBeUndefined();
    } finally {
      cache.stopReapLoop();
    }
  });
});