# 🎯 Minha Missão — avance todo dia

Aplicativo web para qualquer pessoa definir a própria missão e avançar um pouco todo dia, em todas as áreas da vida: **estudo, trabalho, saúde, fé, casa, dinheiro e vida pessoal**.

**Usar agora:** https://estevaofreitasn.github.io/minha-missao/

Desenvolvido por **Estevão Freitas**.

## Funcionalidades

- 🎯 **Missão personalizada** — a pessoa escreve qual é a missão dela
- 📋 **Missões diárias por área** — estudo, trabalho, saúde, fé, casa, dinheiro ou vida pessoal
- ⏱️ **Foco Pomodoro** de 25 minutos valendo 20 XP
- 🌱 **Áreas da vida** personalizáveis
- 🔁 **Revisão e lembretes** com agendamento por dificuldade
- 🏆 **Conquistas, XP, nível e sequência de dias**
- 💾 **Progresso salvo no navegador** (`localStorage`), sem conta e sem custo

## Exemplos de missão

- Saúde: “Caminhar 20 minutos por dia”
- Fé: “Orar e ler a Bíblia toda manhã”
- Dinheiro: “Guardar um valor toda semana”
- Casa: “Manter a casa organizada, um canto por dia”
- Trabalho: “Entregar minhas tarefas no prazo”
- Estudo: “Estudar 30 minutos por dia”

## Tecnologias

HTML, CSS e JavaScript, sem dependências externas.

## Estrutura

- `index.html` — interface: missão principal, missões do dia, foco, áreas, revisão e conquistas
- `style.css` — layout, cartões e barra de progresso
- `script.js` — estado, persistência local, renderização, timer e regras de progresso

## Execução

Abrir o link publicado acima ou o arquivo `index.html` no navegador.

## Funcionamento interno

1. A missão principal e todo o progresso ficam no objeto `estado`, salvo em JSON no `localStorage`.
2. Cada missão do dia tem texto e área; concluir concede 10 XP e atualiza a barra de progresso.
3. Na virada do dia, as missões são desmarcadas e a sequência diária é recalculada.
4. O foco usa `setInterval` de 1 segundo; concluir o ciclo concede 20 XP.
5. Revisões e lembretes guardam próxima data e intervalo: fácil amplia o intervalo, difícil retorna para 1 dia.
6. Conquistas são condições avaliadas sobre o estado, como missão definida, focos concluídos e 100 XP.

## Evoluções previstas

- Notificação sonora ao fim do foco
- Histórico semanal de progresso
- Exportação e importação dos dados locais
