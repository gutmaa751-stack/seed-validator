import { CheckCircle2, XCircle, CircleDashed } from "lucide-react";

const styles = {
  valid: "border-emerald-200 bg-emerald-50 text-emerald-800",
  invalid: "border-red-200 bg-red-50 text-red-800",
  empty: "border-slate-200 bg-white text-slate-500",
};

export const ResultPanel = ({ result }) => {
  const { status, detail } = result;
  const Icon = status === "valid" ? CheckCircle2 : status === "invalid" ? XCircle : CircleDashed;
  const title = status === "valid" ? "Válida" : status === "invalid" ? "Inválida" : "Aguardando palavras";
  return (
    <div data-testid="result-panel" data-status={status} className={`flex items-start gap-4 rounded-2xl border p-6 sm:p-8 transition-colors duration-300 ${styles[status]}`}>
      <Icon className="mt-1 h-8 w-8 shrink-0" strokeWidth={1.75} />
      <div>
        <p data-testid="result-status" className="font-display text-3xl font-semibold tracking-tight">{title}</p>
        <p data-testid="result-detail" className="mt-2 text-sm sm:text-base leading-relaxed opacity-90">
          {status === "valid"
            ? "As 12 palavras estão na lista oficial e o checksum confere. O formato da frase está correto."
            : status === "empty"
            ? "Digite ou cole sua frase de 12 palavras para ver o resultado na hora."
            : detail}
        </p>
      </div>
    </div>
  );
};
