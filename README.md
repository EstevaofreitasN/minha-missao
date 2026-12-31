# 🎯 Missão ETEC — aplicativo web de estudos

Projeto de estudo de **Estevão Freitas**, formado pela ETEC em **Informática** e **Informática para Internet**.

Um aplicativo web que mistura, numa tela só:

- 📋 **Missões diárias** — tarefas do dia que desmarcam sozinhas no dia seguinte
- ⏱️ **Foco Pomodoro** — 25 minutos de foco valendo 20 XP
- 📚 **Lista de matérias**
- 🔁 **Revisão espaçada simples** — tema fácil volta mais tarde, tema difícil volta amanhã
- 🏆 **Conquistas, XP, nível e sequência de dias**
- 💾 **Progresso salvo no navegador** (`localStorage`), sem conta e sem biblioteca paga

Feito só com **HTML, CSS e JavaScript puro**. É um projeto de estudo para reproduzir aprendendo — sem fingir domínio total.

## Arquivos

- `index.html` — as seções da tela (missões, foco, matérias, revisão, conquistas)
- `style.css` — aparência, cartões e barra de progresso
- `script.js` — estado, salvar no navegador, desenhar listas, timer e regras de XP

## Como abrir

Dê dois cliques em `index.html`. Funciona offline depois de baixar os três arquivos.

## Como recriar por partes (passo a passo)

### Parte 1 — Tela
1. Crie `index.html` com um cabeçalho e uma seção por vez.
2. Ligue `style.css` e `script.js` e abra no navegador.

### Parte 2 — Aparência
1. Crie `style.css`: fundo, cartões com sombra e barra de progresso.
2. Mude uma cor e recarregue para ver o efeito.

### Parte 3 — Estado salvo
1. No `script.js`, crie o objeto `estado` com missões, matérias, revisões e XP.
2. Salve com `localStorage.setItem` e leia com `JSON.parse`.
3. Teste: adicione uma missão, recarregue a página e veja que ela continua lá.

### Parte 4 — Missões e progresso
1. Desenhe a lista de missões a partir do estado.
2. Ao marcar uma missão, some 10 XP e atualize a barra de progresso.
3. Ao virar o dia, desmarque as missões e atualize a sequência.

### Parte 5 — Foco Pomodoro
1. Crie o relógio de 25:00 com `setInterval` de 1 segundo.
2. Adicione iniciar, pausar e reiniciar.
3. Ao terminar, some 20 XP. Para testar rápido, troque 25 por 1 minuto.

### Parte 6 — Revisão espaçada
1. Cada tema guarda `proxima` (data) e `intervalo` (dias).
2. **Fácil:** o intervalo cresce (1 → 3 → 7 → 15...). **Difícil:** volta para 1 dia.
3. Mostre “revisar hoje” quando a data chegar.

### Parte 7 — Conquistas
1. Liste conquistas como condições sobre o estado (ex.: `xp >= 100`).
2. Mostre ✅ quando desbloquear e 🔒 quando ainda não.

## Ideias para evoluir depois

- Som ao terminar o foco
- Gráfico da semana
- Exportar e importar o progresso em arquivo
