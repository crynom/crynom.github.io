// Vigenère cipher, shared by the encoder (_tools/encipher.mjs) and the key box (cipher-box.mjs).

export const ENCIPHER = 1;
export const DECIPHER = -1;

// "Lemon tree!" -> "LEMONTREE"
export const cleanKey = (key) => key.toUpperCase().replace(/[^A-Z]/g, "");

// Returns a function that transforms one chunk of text at a time. An article reaches it
// in many chunks (a bold word is its own chunk), so it must remember its place in the key.
//   const encipher = makeCipher("LEMON", ENCIPHER);
//   encipher("Attack ");   // "Lxfopv "
//   encipher("at dawn!");  // "ef rnhr!"
export function makeCipher(key, direction) {
  const k = cleanKey(key);
  if (!k) return (text) => text;

  // TODO(human): return a function (text) => transformed text.
  //   - Shift each A-Z / a-z letter by its key letter (A = 0 ... Z = 25), times `direction`.
  //   - Keep case. Leave everything else (spaces, punctuation, é) exactly as it is.
  //   - Think about: when does the place in the key move forward, and when must it not?
  //   - Check yourself with: node --test _tools/vigenere.test.mjs
  return (text) => text;
}
