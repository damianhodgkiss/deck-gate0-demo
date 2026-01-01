import { test } from "node:test";
import assert from "node:assert/strict";
import { toCsvRow, toCsv } from "../src/csv.js";

test("plain fields are joined by commas", () => {
  assert.equal(toCsvRow(["a", "b", "c"]), "a,b,c");
});

test("a field containing a comma is quoted", () => {
  assert.equal(toCsvRow(["Smith, Jane", "finance"]), '"Smith, Jane",finance');
});

test("a field containing a double-quote has it doubled and is quoted", () => {
  assert.equal(toCsvRow(['She said "hi"', "x"]), '"She said ""hi""",x');
});

test("a field containing a newline is quoted", () => {
  assert.equal(toCsvRow(["line1\nline2", "x"]), '"line1\nline2",x');
});

test("toCsv joins rows with newlines", () => {
  assert.equal(
    toCsv([{ first: "a", second: "b" }, { first: "c", second: "d" }]),
    "first,second\na,b\nc,d",
  );
});

test("toCsv writes a header row built from the field keys", () => {
  assert.equal(
    toCsv([{ name: "Jane", dept: "finance" }]),
    "name,dept\nJane,finance",
  );
});

test("toCsv returns an empty string for no rows", () => {
  assert.equal(toCsv([]), "");
});
