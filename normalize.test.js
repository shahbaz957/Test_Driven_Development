import test from "node:test";
import assert from "node:assert";
import { normalize } from "./normalize.js";

test("that it trimes the spaces", (t) => {
  const result = normalize("  Coders Gyan  ");
  const expected = "Coders Gyan";
  assert.strictEqual(result, expected);
});

test("that it returns empty string if no input is given", (t) => {
  const result = normalize();
  const expected = "";
  assert.strictEqual(result, expected);
});

test("Remove the extra whiteSpaces", (t) => {
  const result = normalize("hello   world");
  const expected = "Hello World";
  assert.strictEqual(result, expected);
});

test("Capitalize the Input", (t) => {
  const result = normalize("hello world");
  const expected = "Hello World";
  assert.strictEqual(result, expected);
});
