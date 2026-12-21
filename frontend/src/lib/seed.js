import { validateMnemonic } from "@scure/bip39";
import { wordlist } from "@scure/bip39/wordlists/english.js";

const WORDS = new Set(wordlist);

const distance = (a, b) => {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
};

export const normalize = (w) => w.trim().toLowerCase();

export const isKnown = (w) => WORDS.has(normalize(w));

export const suggest = (word) => {
  const w = normalize(word);
  if (!w) return [];
  return wordlist
    .map((c) => ({ c, d: c.startsWith(w) ? 0.5 : distance(w, c) }))
    .filter((x) => x.d <= 2)
    .sort((a, b) => a.d - b.d)
    .slice(0, 3)
    .map((x) => x.c);
};

export const splitPhrase = (text) => text.toLowerCase().split(/[\s,;]+/).filter(Boolean);

export const checkPhrase = (words, extra) => {
  const filled = words.filter((w) => normalize(w));
  if (filled.length === 0 && !extra) return { status: "empty" };
  if (extra) return { status: "invalid", reason: "count", detail: `Há ${extra} palavra(s) a mais além do campo 12. Este verificador aceita exatamente 12.` };
  const unknown = words.map((w, i) => (normalize(w) && !isKnown(w) ? i : -1)).filter((i) => i >= 0);
  if (unknown.length) return { status: "invalid", reason: "unknown", unknown, detail: `${unknown.length === 1 ? "1 palavra não está" : `${unknown.length} palavras não estão`} na lista oficial BIP39: ${unknown.map((i) => `#${i + 1}`).join(", ")}.` };
  if (filled.length < 12) return { status: "invalid", reason: "count", detail: `Faltam ${12 - filled.length} de 12 palavras.` };
  if (validateMnemonic(words.map(normalize).join(" "), wordlist)) return { status: "valid" };
  return { status: "invalid", reason: "checksum", detail: "Todas as palavras existem na lista, mas o código de conferência (checksum) não bate. Provavelmente há uma palavra errada ou fora de ordem." };
};
