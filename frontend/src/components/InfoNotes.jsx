const notes = [
  ["O que é verificado", "Se a frase tem 12 palavras, se todas estão na lista oficial BIP39 (2048 palavras em inglês) e se a última palavra bate com o checksum. Padrão usado por MetaMask, Trust Wallet, Ledger, Exodus e outras."],
  ["O que NÃO é verificado", "Saldo, nem se a frase é da sua carteira. Uma única palavra trocada pode gerar outra frase válida de uma carteira diferente."],
  ["Por que palavras aleatórias falham", "Por causa do checksum, 12 palavras aleatórias da lista dão frase inválida em cerca de 15 de cada 16 tentativas."],
  ["Segurança", "Quem tem a frase controla os fundos. Nunca cole sua frase em sites que você não confia, e nunca a compartilhe com ninguém."],
];

export const InfoNotes = () => (
  <section data-testid="info-notes" className="mt-16 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-slate-200 pt-10 md:grid-cols-2">
    {notes.map(([t, d]) => (
      <div key={t}>
        <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500">{t}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
      </div>
    ))}
  </section>
);
