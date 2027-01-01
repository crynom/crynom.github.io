// Vigenère autokey cipher, shared by the encoder (_tools/encipher.mjs) and the key box (cipher-box.mjs).

export const ENCIPHER = 1;
export const DECIPHER = -1;

// "Lemon tree!" -> "LEMONTREE"
export const cleanKey = (key) => key.toUpperCase().replace(/[^A-Z]/g, "");

// Returns a function that transforms one chunk of text at a time. An article reaches it
// in many chunks (a bold word is its own chunk), so it remembers its place between calls.
//   const encipher = makeCipher("QUEENLY", ENCIPHER);
//   encipher("Attack ");   // "Qnxepv "
//   encipher("at dawn!");  // "yt wtwp!"
export function makeCipher(key, direction) {
  // Autokey: the key is used once, then the article's own letters carry it on,
  // so it never repeats. QUEENLY + "attack at dawn" -> QUEENLYATTACKATDAWN...
  const shifts = Array.from(cleanKey(key), (letter) => letter.charCodeAt(0) - 65);
  if (!shifts.length) return (text) => text;
  let place = 0; // counts letters only, so spaces and punctuation use up no key

  return (text) =>
    text.replace(/[a-z]/gi, (ch) => {
      const base = ch <= "Z" ? 65 : 97; // "A" or "a"
      const index = ch.charCodeAt(0) - base;
      const newIndex = (index + direction * shifts[place++] + 26) % 26;
      // Always extend the key with the readable letter: the input when enciphering, the output when deciphering.
      shifts.push(direction === ENCIPHER ? index : newIndex);
      return String.fromCharCode(base + newIndex);
    });
}
