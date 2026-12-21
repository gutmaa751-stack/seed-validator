# Verificador de Frase de 12 Palavras

Uma página simples que diz se uma frase de recuperação (seed) de 12 palavras de uma carteira de criptomoedas é válida ou inválida.
Toda a verificação acontece no próprio navegador: a frase nunca é enviada nem salva em lugar nenhum.

## Como funciona (informação antes de criar)
- Carteiras como MetaMask, Trust Wallet, Ledger, Exodus e Electrum (modo BIP39) usam o padrão **BIP39**: 2048 palavras oficiais em inglês.
- Uma frase é **válida** quando: tem exatamente 12 palavras, todas estão na lista oficial, e a última palavra bate com o "código de conferência" (checksum) calculado a partir das outras 11.
- Por causa do checksum, digitar 12 palavras aleatórias da lista dá frase inválida em cerca de 15 de cada 16 tentativas.
- **Limites importantes:** "válida" significa apenas que o formato está correto. Não indica se a carteira tem saldo, nem que é a *sua* carteira — uma única palavra trocada pode gerar outra frase válida de uma carteira diferente.
- **Segurança:** quem tem a frase controla os fundos. Por isso a verificação será feita só no aparelho, sem internet envolvida após a página abrir. Nunca cole sua frase em sites que você não confia.

## Para quem é
Pessoas que anotaram a frase de recuperação e querem conferir se não erraram nenhuma palavra antes de guardá-la ou restaurar a carteira.

## Funcionalidades e experiência
- 12 campos numerados (ou colar a frase inteira de uma vez, que é distribuída automaticamente).
- Resultado claro: **Válida** ou **Inválida**, com o motivo (quantidade errada, palavra fora da lista, checksum não confere).
- Palavra que não existe na lista fica destacada em vermelho.
- Sugestões de palavras parecidas para erros de digitação (ex.: "abandn" → "abandon").
- Botão "Limpar" que apaga tudo da tela.
- Aviso visível de que nada é enviado nem armazenado.

## Fluxo do usuário
1. Abre a página e lê o aviso de segurança.
2. Digita ou cola as 12 palavras.
3. Vê o resultado na hora, com palavras problemáticas destacadas e sugestões.
4. Corrige se necessário e clica em "Limpar" ao terminar.

## Visual
Limpo, sóbrio e passando confiança; poucos elementos, resultado em destaque com cor verde (válida) ou vermelha (inválida). Funciona bem no celular. Interface em português.

## Fases
- **Fase 1 (MVP, construída agora):** verificação de 12 palavras em inglês no navegador, destaque de palavras erradas, sugestões de correção, botão limpar, aviso de segurança.
- **Fase 2:** aceitar 15, 18, 21 e 24 palavras e lista em português.
- **Fase 3:** mostrar o primeiro endereço Bitcoin/Ethereum gerado pela frase para comparar com o da carteira (sempre localmente).

## Premissas
- Verificação apenas no navegador, sem servidor, sem login e sem histórico (decidido por segurança).
- Somente 12 palavras e lista oficial BIP39 em inglês.
- Incluídos: destaque da palavra errada e sugestões de correção; geração de endereço fica para a fase 3.
- Não consulta saldo nem blockchain.
