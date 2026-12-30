// Turns a private article into an enciphered post.
//   node _tools/encipher.mjs _private/2026-12-30-some-title.md
// The private file is a normal post plus a `key: ...` line in its front matter.
// _private/ is git-ignored: this repo is public, so never commit the original or put it in _drafts/.
import { readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { makeCipher, cleanKey, ENCIPHER, DECIPHER } from "../assets/js/vigenere.mjs";

// Markdown syntax that must survive as is, and that never shows up as text on the page.
const KEEP = new RegExp(
  [
    /\]\([^)]*\)/, // link and image targets
    /\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/, // math
    /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>/, // HTML
    /&#?\w+;/, // entities
    /^[ \t]*(?:```|~~~)[^\n]*/, // code fence language
    /\{:[^}]*\}/, // kramdown attributes
  ].map((r) => r.source).join("|"),
  "gm"
);

// Syntax whose page text differs from its source, which would knock the key out of step.
const UNSUPPORTED = [
  [/<(?:https?:|mailto:|[^\s<>]+@)[^>]*>/, "bare <links>; use [text](url)"],
  [/\[\^[^\]]+\]/, "footnotes"],
  [/^ {0,3}\[[^\]]+\]:/m, "reference links; use [text](url)"],
  [/\]\[/, "reference links; use [text](url)"],
  [/!\[[^\]]*[a-zA-Z][^\]]*\]/, "image descriptions; leave the [] empty"],
];

export function transform(markdown, key, direction) {
  const cipher = makeCipher(key, direction);
  let out = "";
  let last = 0;
  for (const m of markdown.matchAll(KEEP)) {
    out += cipher(markdown.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  return out + cipher(markdown.slice(last));
}

export function encipherPost(source) {
  const parts = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?\n)---\n([\s\S]*)$/);
  if (!parts) throw new Error("No front matter found.");
  const [, front, body] = parts;

  const key = front.match(/^key:(.*)$/m)?.[1] ?? "";
  if (!cleanKey(key)) throw new Error("Add a `key: ...` line with at least one letter to the front matter.");
  for (const [pattern, name] of UNSUPPORTED) {
    if (pattern.test(body)) throw new Error(`Enciphered posts can't use ${name}.`);
  }
  if (/\{\{|\{%/.test(body.replace(KEEP, ""))) throw new Error("Enciphered posts can only use Liquid inside link targets.");

  const secret = transform(body, key, ENCIPHER);
  if (secret === body) throw new Error("The text came out unchanged, so nothing was written. Is makeCipher done, and the key not just A's?");
  if (transform(secret, key, DECIPHER) !== body) throw new Error("Deciphering did not give the original back, so nothing was written.");

  return `---\n${front.replace(/^key:.*\n/m, "")}cipher: vigenere\n---\n${secret}`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const input = process.argv[2];
  if (!input) {
    console.error("Usage: node _tools/encipher.mjs _private/YYYY-MM-DD-title.md");
    process.exit(1);
  }
  try {
    const output = join(fileURLToPath(new URL("../_posts/", import.meta.url)), basename(input));
    const post = encipherPost(readFileSync(input, "utf8"));
    writeFileSync(output, post);
    console.log(`Wrote ${output}`);
    const links = post.match(/\]\([^)]+\)/g) ?? [];
    if (links.length) console.log(`Left readable: ${links.length} link target(s).`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
