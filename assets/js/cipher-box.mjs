// Re-deciphers the article on every keystroke in the key box.
import { makeCipher, DECIPHER } from "./vigenere.mjs";

const box = document.querySelector("#cipher-key");
const article = document.querySelector("#ciphertext");

// Every piece of text in reading order, with its enciphered original.
// Rendered math is skipped because the encoder leaves math alone.
const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, (node) =>
  node.parentElement.closest(".katex") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
);
const pieces = [];
while (walker.nextNode()) pieces.push({ node: walker.currentNode, original: walker.currentNode.data });

function update() {
  const decipher = makeCipher(box.value, DECIPHER);
  for (const { node, original } of pieces) node.data = decipher(original);
}

box.addEventListener("input", update);
update(); // browsers may refill the box after a reload
