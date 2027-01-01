// node --test _tools/vigenere.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { makeCipher, ENCIPHER, DECIPHER } from "../assets/js/vigenere.mjs";
import { encipherPost } from "./encipher.mjs";

test("textbook autokey example", () => {
  assert.equal(makeCipher("QUEENLY", ENCIPHER)("ATTACKATDAWN"), "QNXEPVYTWTWP");
  assert.equal(makeCipher("QUEENLY", DECIPHER)("QNXEPVYTWTWP"), "ATTACKATDAWN");
});

test("keeps case, spaces, punctuation and accents", () => {
  assert.equal(makeCipher("queenly", ENCIPHER)("Attack, at dawn é!"), "Qnxepv, yt wtwp é!");
});

test("remembers its place between chunks, both ways", () => {
  const encipher = makeCipher("QUEENLY", ENCIPHER);
  assert.equal(encipher("Attack ") + encipher("at dawn!"), "Qnxepv yt wtwp!");
  const decipher = makeCipher("QUEENLY", DECIPHER);
  assert.equal(decipher("Qnxepv yt") + decipher(" wtwp!"), "Attack at dawn!");
});

test("the key does not repeat", () => {
  // A repeating key would turn this into "bcbcbcbc".
  assert.equal(makeCipher("bc", ENCIPHER)("aaaaaaaa"), "bcaaaaaa");
});

test("an empty key changes nothing", () => {
  assert.equal(makeCipher(" 42 ", DECIPHER)("Lxfopv"), "Lxfopv");
});

test("a post loses its key and keeps its link targets", () => {
  const post = encipherPost("---\ntitle: Hi\nkey: queenly\n---\nAttack [at](https://a.b/c) dawn\n");
  assert.equal(post, "---\ntitle: Hi\ncipher: vigenere\n---\nQnxepv [yt](https://a.b/c) wtwp\n");
});
