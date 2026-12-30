const test = require("node:test");
const assert = require("node:assert/strict");
const { add } = require("./calculator");

test("adds two numbers correctly", () => {
  assert.equal(add(2, 3), 5);
});

test("adds negative numbers correctly", () => {
  assert.equal(add(-2, -3), -5);
});

