import { useMemo, useRef, useState } from "react";
import "@/App.css";
import { ShieldCheck, Eraser } from "lucide-react";
import { WordInput } from "@/components/WordInput";
import { ResultPanel } from "@/components/ResultPanel";
import { InfoNotes } from "@/components/InfoNotes";
import { BulkImport } from "@/components/BulkImport";
import { checkPhrase, splitPhrase } from "@/lib/seed";

const EMPTY = Array(12).fill("");

function App() {
  const [words, setWords] = useState(EMPTY);
  const [extra, setExtra] = useState(0);
  const refs = useRef([]);
  const result = useMemo(() => checkPhrase(words, extra), [words, extra]);

  const setWord = (i, v) => {
    if (/\s/.test(v.trim())) return distribute(i, v);
    setExtra(0);
    setWords((w) => w.map((x, j) => (j === i ? v.trim() : x)));
  };

  const distribute = (start, text) => {
    const parts = splitPhrase(text);
    const next = [...words];
    parts.slice(0, 12 - start).forEach((p, k) => (next[start + k] = p));
    setWords(next);
    setExtra(Math.max(0, start + parts.length - 12));
    refs.current[Math.min(11, start + parts.length - 1)]?.focus();
  };

  const onPaste = (i, e) => {
    const text = e.clipboardData.getData("text");
    if (splitPhrase(text).length > 1) {
      e.preventDefault();
      distribute(i, text);
    }
  };

  const clear = () => {
    setWords(EMPTY);
    setExtra(0);
    refs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        <p className="font-mono text-xs uppercase tracking-wider text-slate-500">Verificador BIP39 · 12 palavras</p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Sua frase de recuperação é válida?</h1>
        <p className="mt-4 max-w-2xl text-base text-slate-600">Confira se você anotou as 12 palavras da sua carteira de criptomoedas corretamente.</p>

        <div data-testid="privacy-notice-banner" className="mt-8 flex items-start gap-3 rounded-xl border border-emerald-600/20 bg-emerald-600/5 p-4 text-sm text-emerald-900">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
          <p><strong>Nada é enviado nem armazenado.</strong> Toda a verificação acontece no seu navegador, sem internet envolvida. Ao terminar, clique em “Limpar”.</p>
        </div>

        <div className="mt-10 flex items-end justify-between gap-4">
          <p className="text-sm text-slate-500">Digite palavra por palavra ou cole a frase inteira no primeiro campo.</p>
          <button
            type="button"
            data-testid="clear-button"
            onClick={clear}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-slate-900 active:scale-95"
          >
            <Eraser className="h-4 w-4" /> Limpar
          </button>
        </div>

        <div data-testid="words-grid" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {words.map((w, i) => (
            <WordInput key={i} index={i} value={w} onChange={setWord} onPaste={onPaste} onPick={setWord} inputRef={(el) => (refs.current[i] = el)} />
          ))}
        </div>

        <div className="mt-8">
          <ResultPanel result={result} />
        </div>

        <BulkImport />

        <InfoNotes />
      </main>
    </div>
  );
}

export default App;
