// Missão ETEC — JavaScript puro, sem biblioteca
// Ideia: missões diárias + foco + revisão espaçada + conquistas + XP

const CHAVE = "missaoEtecV1";
const hoje = new Date().toISOString().slice(0, 10);

let estado = JSON.parse(localStorage.getItem(CHAVE)) || {
  missoes: [
    { texto: "Revisar uma matéria por 20 minutos", feita: false },
    { texto: "Fazer um foco Pomodoro completo", feita: false },
    { texto: "Revisar um tema antigo", feita: false }
  ],
  materias: ["HTML e CSS", "JavaScript", "Banco de Dados"],
  revisoes: [],
  xp: 0,
  focos: 0,
  totalFeitas: 0,
  sequencia: 0,
  ultimoDia: ""
};

// Novo dia: desmarca as missões e atualiza a sequência
if (estado.ultimoDia !== hoje) {
  const ontem = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  estado.sequencia = estado.ultimoDia === ontem ? estado.sequencia + 1 : 1;
  estado.ultimoDia = hoje;
  estado.missoes.forEach(m => m.feita = false);
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(estado));
}

function ganharXp(pontos) {
  estado.xp += pontos;
}

function itemLista(texto) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.className = "texto";
  span.textContent = texto;
  li.appendChild(span);
  return li;
}

function botao(rotulo, aoClicar) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = rotulo;
  b.addEventListener("click", aoClicar);
  return b;
}

function desenhar() {
  // Placar e progresso
  document.getElementById("xp").textContent = "XP: " + estado.xp;
  document.getElementById("nivel").textContent = "Nível " + (Math.floor(estado.xp / 100) + 1);
  document.getElementById("sequencia").textContent = "Sequência: " + estado.sequencia + " dia(s)";
  const feitas = estado.missoes.filter(m => m.feita).length;
  const pct = estado.missoes.length ? Math.round(feitas / estado.missoes.length * 100) : 0;
  document.getElementById("barra-progresso").style.width = pct + "%";
  document.getElementById("resumo-progresso").textContent = pct + "% das missões de hoje (" + feitas + "/" + estado.missoes.length + ")";

  // Missões
  const listaMissoes = document.getElementById("lista-missoes");
  listaMissoes.innerHTML = "";
  estado.missoes.forEach((missao, i) => {
    const li = itemLista(missao.texto);
    if (missao.feita) li.className = "feita";
    const caixa = document.createElement("input");
    caixa.type = "checkbox";
    caixa.checked = missao.feita;
    caixa.addEventListener("change", () => {
      missao.feita = caixa.checked;
      if (caixa.checked) { ganharXp(10); estado.totalFeitas++; }
      salvar(); desenhar();
    });
    li.prepend(caixa);
    li.appendChild(botao("Apagar", () => { estado.missoes.splice(i, 1); salvar(); desenhar(); }));
    listaMissoes.appendChild(li);
  });

  // Matérias
  const listaMaterias = document.getElementById("lista-materias");
  listaMaterias.innerHTML = "";
  estado.materias.forEach((materia, i) => {
    const li = itemLista(materia);
    li.appendChild(botao("Apagar", () => { estado.materias.splice(i, 1); salvar(); desenhar(); }));
    listaMaterias.appendChild(li);
  });

  // Revisão espaçada: fácil empurra para mais longe, difícil volta amanhã
  const listaRevisoes = document.getElementById("lista-revisoes");
  listaRevisoes.innerHTML = "";
  if (!estado.revisoes.length) listaRevisoes.appendChild(itemLista("Nenhum tema ainda. Adicione o primeiro!"));
  estado.revisoes.forEach(revisao => {
    const quando = revisao.proxima <= hoje ? "revisar hoje" : "próxima: " + revisao.proxima;
    const li = itemLista(revisao.tema + " — " + quando);
    li.appendChild(botao("Fácil", () => {
      revisao.intervalo = Math.min(revisao.intervalo * 2 + 1, 30);
      revisao.proxima = new Date(Date.now() + revisao.intervalo * 86400000).toISOString().slice(0, 10);
      ganharXp(15); salvar(); desenhar();
    }));
    li.appendChild(botao("Difícil", () => {
      revisao.intervalo = 1;
      revisao.proxima = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
      ganharXp(5); salvar(); desenhar();
    }));
    listaRevisoes.appendChild(li);
  });

  // Conquistas
  const conquistas = [
    ["🌱 Primeira missão", estado.totalFeitas >= 1],
    ["🔥 Cinco missões", estado.totalFeitas >= 5],
    ["⏱️ Primeiro foco completo", estado.focos >= 1],
    ["⭐ 100 XP", estado.xp >= 100],
    ["📚 Três matérias", estado.materias.length >= 3],
    ["🔁 Três temas de revisão", estado.revisoes.length >= 3]
  ];
  const listaConquistas = document.getElementById("lista-conquistas");
  listaConquistas.innerHTML = "";
  conquistas.forEach(([nome, ok]) => {
    const li = itemLista((ok ? "✅ " : "🔒 ") + nome);
    li.className = ok ? "conquista" : "bloqueada";
    listaConquistas.appendChild(li);
  });
}

// Formulários
function ligarFormulario(idForm, idCampo, aoAdicionar) {
  document.getElementById(idForm).addEventListener("submit", evento => {
    evento.preventDefault();
    const campo = document.getElementById(idCampo);
    const valor = campo.value.trim();
    if (!valor) return;
    aoAdicionar(valor);
    campo.value = "";
    salvar(); desenhar();
  });
}
ligarFormulario("form-missao", "nova-missao", v => estado.missoes.push({ texto: v, feita: false }));
ligarFormulario("form-materia", "nova-materia", v => estado.materias.push(v));
ligarFormulario("form-revisao", "novo-tema", v => estado.revisoes.push({ tema: v, proxima: hoje, intervalo: 1 }));

// Pomodoro de foco: 25 minutos
let segundos = 25 * 60;
let timer = null;
function mostrarRelogio() {
  const min = String(Math.floor(segundos / 60)).padStart(2, "0");
  const seg = String(segundos % 60).padStart(2, "0");
  document.getElementById("relogio").textContent = min + ":" + seg;
}
document.getElementById("iniciar").addEventListener("click", () => {
  if (timer) return;
  timer = setInterval(() => {
    segundos--;
    mostrarRelogio();
    if (segundos <= 0) {
      clearInterval(timer); timer = null;
      segundos = 25 * 60; mostrarRelogio();
      estado.focos++; ganharXp(20);
      salvar(); desenhar();
      alert("Foco completo! +20 XP. Faça uma pausa de 5 minutos.");
    }
  }, 1000);
});
document.getElementById("pausar").addEventListener("click", () => { clearInterval(timer); timer = null; });
document.getElementById("reiniciar").addEventListener("click", () => {
  clearInterval(timer); timer = null; segundos = 25 * 60; mostrarRelogio();
});

salvar();
desenhar();
mostrarRelogio();
