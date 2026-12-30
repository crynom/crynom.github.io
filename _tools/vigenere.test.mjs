// node --test _tools/vigenere.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { makeCipher, ENCIPHER, DECIPHER } from "../assets/js/vigenere.mjs";
import { encipherPost } from "./encipher.mjs";

test("textbook example", () => {
  assert.equal(makeCipher("LEMON", ENCIPHER)("ATTACKATDAWN"), "LXFOPVEFRNHR");
  assert.equal(makeCipher("LEMON", DECIPHER)("LXFOPVEFRNHR"), "ATTACKATDAWN");
});

test("keeps case, spaces, punctuation and accents", () => {
  assert.equal(makeCipher("lemon", ENCIPHER)("Attack, at dawn é!"), "Lxfopv, ef rnhr é!");
});

test("remembers its place between chunks", () => {
  const encipher = makeCipher("LEMON", ENCIPHER);
  assert.equal(encipher("Attack ") + encipher("at dawn!"), "Lxfopv ef rnhr!");
});

test("an empty key changes nothing", () => {
  assert.equal(makeCipher(" 42 ", DECIPHER)("Lxfopv"), "Lxfopv");
});

test("a post loses its key and keeps its link targets", () => {
  const post = encipherPost("---\ntitle: Hi\nkey: lemon\n---\nAttack [at](https://a.b/c) dawn\n");
  assert.equal(post, "---\ntitle: Hi\ncipher: vigenere\n---\nLxfopv [ef](https://a.b/c) rnhr\n");
});
