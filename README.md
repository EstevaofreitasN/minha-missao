# 🎯 Missão ETEC — aplicativo web de produtividade

Aplicativo web desenvolvido por **Estevão Freitas**, formado pela ETEC em Informática e Informática para Internet.

## Funcionalidades

- 📋 **Missões diárias** com reinício automático a cada dia
- ⏱️ **Foco Pomodoro** de 25 minutos com recompensa de 20 XP
- 📚 **Cadastro de matérias**
- 🔁 **Revisão espaçada** com agendamento por nível de dificuldade
- 🏆 **Conquistas, XP, nível e sequência de dias**
- 💾 **Persistência local** com `localStorage`, sem dependências externas

## Tecnologias

HTML, CSS e JavaScript.

## Estrutura

- `index.html` — interface e seções do aplicativo
- `style.css` — layout, cartões e barra de progresso
- `script.js` — estado, persistência, renderização, timer e regras de progresso

## Execução

Abrir `index.html` no navegador. O aplicativo funciona localmente, sem servidor.

## Funcionamento interno

### 1. Interface
A tela é dividida em missões, foco, matérias, revisão e conquistas, com placar de XP, nível e sequência.

### 2. Estado e persistência
O objeto `estado` concentra missões, matérias, revisões e XP. A cada alteração, o estado é serializado em JSON e salvo no `localStorage`; na abertura, é restaurado com `JSON.parse`.

### 3. Missões e progresso
Concluir uma missão concede 10 XP e atualiza a barra de progresso. Na virada do dia, as missões são desmarcadas e a sequência diária é recalculada.

### 4. Foco Pomodoro
O temporizador usa `setInterval` de 1 segundo, com iniciar, pausar e reiniciar. Ao concluir o ciclo, são concedidos 20 XP.

### 5. Revisão espaçada
Cada tema guarda a próxima data e o intervalo em dias. Revisão fácil amplia o intervalo (1 → 3 → 7 → 15 dias); revisão difícil retorna o intervalo para 1 dia.

### 6. Conquistas
As conquistas são condições avaliadas sobre o estado (missões concluídas, focos, XP, matérias e temas de revisão) e exibidas como desbloqueadas ou bloqueadas.

## Evoluções previstas

- Notificação sonora ao fim do foco
- Histórico semanal de progresso
- Exportação e importação dos dados locais
