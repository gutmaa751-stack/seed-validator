# PRD — Verificador de Frase de 12 Palavras
Problem: "dar pra saber se uma frase de 12 palavras é valida ou invalida? carteira de criptomoedas"

## Architecture
Frontend-only React page (no backend calls). @scure/bip39 + English wordlist; checksum validated in browser.

## Persona
Crypto wallet owners verifying a written-down recovery phrase.

## Implemented (Dec 2026)
- 12 numbered inputs, paste auto-distribution, instant Válida/Inválida with reason (count, unknown words, checksum)
- Unknown words highlighted red + typo suggestions (clickable), Limpar button, privacy notice, info notes
- .txt import (one phrase per line), lists only valid lines with line number, read locally
- Export valid phrases to .txt (validas_<arquivo>.txt), generated locally

## Backlog
- P1: 15/18/21/24 words, Portuguese wordlist
- P2: Show first BTC/ETH address locally for comparison
