# Caça Peças

Promoções de peças de PC, periféricos, quarto gamer, jogos grátis e cupons.
Site: https://nunessof.github.io/caca-pecas/

- `buscar.js` busca as ofertas sozinho (KaBuM!, Epic Games, Steam) 6 vezes por dia pelo GitHub Actions (identificado como CacaPecasBot, respeitando o robots.txt e parando se a loja recusar).
- `curadoria.json` é a revisão feita pelo Claude quando o PC está ligado (inclui Terabyte, Pichau e outras lojas).
- `atualizar.js` monta o site em `publicar/` e guarda o histórico de preços em `historico.json`.
