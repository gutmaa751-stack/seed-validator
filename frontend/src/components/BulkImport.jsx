import { useRef, useState } from "react";
import { FileUp, CheckCircle2, X, Download } from "lucide-react";
import { checkPhrase, splitPhrase } from "@/lib/seed";

const exportValid = ({ name, valid }) => {
  const url = URL.createObjectURL(new Blob([valid.map((v) => v.phrase).join("\n") + "\n"], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `validas_${name.replace(/\.txt$/i, "")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
};

const findValid = (text) =>
  text.split(/\r?\n/).flatMap((line, i) => {
    const words = splitPhrase(line);
    return words.length === 12 && checkPhrase(words, 0).status === "valid" ? [{ line: i + 1, phrase: words.join(" ") }] : [];
  });

export const BulkImport = () => {
  const [data, setData] = useState(null);
  const inputRef = useRef(null);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setData({ name: file.name, total: text.split(/\r?\n/).filter((l) => l.trim()).length, valid: findValid(text) });
    e.target.value = "";
  };

  return (
    <section data-testid="bulk-import" className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">Importar arquivo .txt</h2>
          <p className="mt-1 text-sm text-slate-600">Uma frase de 12 palavras por linha. Mostramos só as válidas. O arquivo é lido no seu aparelho e não é enviado.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input ref={inputRef} type="file" accept=".txt,text/plain" onChange={onFile} className="hidden" data-testid="bulk-file-input" />
          <button type="button" data-testid="bulk-import-button" onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-transform hover:bg-slate-800 active:scale-95">
            <FileUp className="h-4 w-4" /> Escolher arquivo
          </button>
          {data?.valid.length > 0 && (
            <button type="button" data-testid="bulk-export-button" onClick={() => exportValid(data)} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-transform hover:bg-emerald-700 active:scale-95">
              <Download className="h-4 w-4" /> Exportar válidas (.txt)
            </button>
          )}
          {data && (
            <button type="button" data-testid="bulk-clear-button" onClick={() => setData(null)} className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-4 py-2.5 text-sm font-medium transition-colors hover:border-slate-900">
              <X className="h-4 w-4" /> Limpar
            </button>
          )}
        </div>
      </div>

      {data && (
        <div className="mt-6">
          <p data-testid="bulk-summary" className="font-mono text-xs uppercase tracking-wider text-slate-500">
            {data.name} · {data.valid.length} válida(s) de {data.total} linha(s)
          </p>
          {data.valid.length === 0 ? (
            <p data-testid="bulk-no-valid" className="mt-4 text-sm text-slate-600">Nenhuma frase válida encontrada no arquivo.</p>
          ) : (
            <ul data-testid="bulk-valid-list" className="mt-4 divide-y divide-emerald-100 rounded-xl border border-emerald-200 bg-emerald-50">
              {data.valid.map((v) => (
                <li key={v.line} data-testid={`bulk-valid-line-${v.line}`} className="flex items-start gap-3 px-4 py-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="w-16 shrink-0 font-mono text-xs text-emerald-700">linha {v.line}</span>
                  <span className="break-words font-mono text-sm text-emerald-900">{v.phrase}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
};
