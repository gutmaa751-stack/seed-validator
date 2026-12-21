import { isKnown, normalize, suggest } from "@/lib/seed";

export const WordInput = ({ index, value, onChange, onPaste, onPick, inputRef }) => {
  const filled = normalize(value) !== "";
  const bad = filled && !isKnown(value);
  const tips = bad ? suggest(value) : [];
  return (
    <div className="flex flex-col gap-1">
      <label
        className={`group flex items-center gap-2 rounded-lg border px-3 h-12 transition-colors duration-150 ${
          bad ? "border-red-500 bg-red-50" : `bg-white focus-within:border-slate-900 ${filled ? "border-slate-300" : "border-slate-200"}`
        }`}
      >
        <span className="w-5 shrink-0 text-right font-mono text-xs text-slate-400">{index + 1}</span>
        <input
          ref={inputRef}
          data-testid={`word-input-${index + 1}`}
          value={value}
          onChange={(e) => onChange(index, e.target.value)}
          onPaste={(e) => onPaste(index, e)}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className={`w-full bg-transparent font-mono text-sm sm:text-base tracking-wide outline-none ${bad ? "text-red-700" : "text-slate-900"}`}
        />
      </label>
      {tips.length > 0 && (
        <div className="flex flex-wrap gap-1" data-testid={`word-suggestions-${index + 1}`}>
          {tips.map((t) => (
            <button
              key={t}
              type="button"
              data-testid={`suggestion-${index + 1}-${t}`}
              onClick={() => onPick(index, t)}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-700 transition-colors hover:border-slate-900 hover:bg-white"
            >
              {t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
