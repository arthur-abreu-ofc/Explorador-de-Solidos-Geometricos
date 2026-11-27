
const perguntas = [
  {
    pergunta: "Observe a planificação abaixo. Qual sólido geométrico ela representa?",
    resposta: "Pirâmide de base quadrada",
    explicacao: "Essa planificação possui um quadrado como base e quatro triângulos como faces laterais, formando uma pirâmide de base quadrada.",
    svg: `
      <svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#0f172a" stroke-width="2" stroke-linejoin="round">
          <rect x="150" y="90" width="100" height="100" fill="#60a5fa"/>
          <polygon points="150,90 250,90 200,20" fill="#10b981"/>
          <polygon points="250,90 250,190 320,140" fill="#f59e0b"/>
          <polygon points="150,190 250,190 200,260" fill="#34d399"/>
          <polygon points="150,90 150,190 80,140" fill="#fbbf24"/>
        </g>
        <g fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">
          <text x="200" y="145">Base</text>
        </g>
      </svg>
    `,
    alternativas: [
      "Pirâmide de base quadrada",
      "Prisma triangular",
      "Cubo",
      "Cone",
      "Prisma hexagonal"
    ]
  },

  {
    pergunta: "Observe a planificação abaixo. Qual sólido geométrico ela representa?",
    resposta: "Paralelepípedo",
    explicacao: "A planificação apresenta seis faces retangulares, organizadas em uma estrutura que pode ser dobrada para formar um paralelepípedo.",
    svg: `
      <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#0f172a" stroke-width="2">
          <rect x="125" y="85" width="110" height="75" fill="#10b981"/>
          <rect x="15" y="85" width="110" height="75" fill="#f59e0b"/>
          <rect x="235" y="85" width="55" height="75" fill="#fbbf24"/>
          <rect x="290" y="85" width="110" height="75" fill="#34d399"/>
          <rect x="125" y="30" width="110" height="55" fill="#60a5fa"/>
          <rect x="125" y="160" width="110" height="55" fill="#3b82f6"/>
        </g>
        <g fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">
          <text x="180" y="125">Frente</text>
          <text x="70" y="125" fill="#0f172a">Lateral</text>
          <text x="262" y="125" fill="#0f172a">Lado</text>
          <text x="345" y="125" fill="#0f172a">Trás</text>
          <text x="180" y="61" fill="#0f172a">Topo</text>
          <text x="180" y="193">Base</text>
        </g>
      </svg>
    `,
    alternativas: [
      "Cubo",
      "Prisma triangular",
      "Paralelepípedo",
      "Pirâmide de base quadrada",
      "Cilindro"
    ]
  },

  {
    pergunta: "Observe a planificação abaixo. Qual sólido geométrico ela representa?",
    resposta: "Prisma hexagonal",
    explicacao: "A figura possui seis retângulos que formam a superfície lateral e dois hexágonos que representam as bases do prisma.",
    svg: `
      <svg viewBox="0 0 440 270" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#0f172a" stroke-width="2" stroke-linejoin="round">
          <rect x="76" y="100" width="48" height="90" fill="#10b981"/>
          <rect x="124" y="100" width="48" height="90" fill="#34d399"/>
          <rect x="172" y="100" width="48" height="90" fill="#60a5fa"/>
          <rect x="220" y="100" width="48" height="90" fill="#3b82f6"/>
          <rect x="268" y="100" width="48" height="90" fill="#f59e0b"/>
          <rect x="316" y="100" width="48" height="90" fill="#fbbf24"/>

          <polygon points="172,100 196,86 220,100 220,128 196,142 172,128" fill="#2563eb"/>
          <polygon points="172,190 196,176 220,190 220,218 196,232 172,218" fill="#2563eb"/>
        </g>
        <g fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">
          <text x="196" y="117">Base</text>
          <text x="196" y="207">Base</text>
        </g>
      </svg>
    `,
    alternativas: [
      "Prisma triangular",
      "Cilindro",
      "Pirâmide hexagonal",
      "Prisma hexagonal",
      "Paralelepípedo"
    ]
  }
];

let perguntaAtual = 0;
let acertos = 0;
let respostaSelecionada = null;
let respondida = false;

const elementoNumero = document.getElementById("numero-pergunta");
const elementoPontuacao = document.getElementById("pontuacao");
const elementoProgresso = document.getElementById("progresso");
const elementoPergunta = document.getElementById("pergunta");
const elementoImagem = document.getElementById("imagem-planificacao");
const elementoAlternativas = document.getElementById("alternativas");
const elementoFeedback = document.getElementById("feedback");

const btnConfirmar = document.getElementById("btn-confirmar");
const btnProxima = document.getElementById("btn-proxima");

const areaQuiz = document.getElementById("area-quiz");
const areaResultado = document.getElementById("resultado");

function embaralhar(array) {
  const copia = [...array];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}

function carregarPergunta() {
  const dados = perguntas[perguntaAtual];

  respostaSelecionada = null;
  respondida = false;

  elementoNumero.textContent =
    `PERGUNTA ${perguntaAtual + 1} DE ${perguntas.length}`;

  elementoPontuacao.textContent = `${acertos} acertos`;

  elementoProgresso.style.width =
    `${((perguntaAtual + 1) / perguntas.length) * 100}%`;

  elementoPergunta.textContent = dados.pergunta;
  elementoImagem.innerHTML = dados.svg;

  elementoFeedback.textContent = "";
  elementoFeedback.className = "feedback";

  btnConfirmar.hidden = false;
  btnConfirmar.disabled = true;
  btnProxima.hidden = true;

  elementoAlternativas.innerHTML = "";

  const alternativas = embaralhar(dados.alternativas);

  alternativas.forEach((alternativa, indice) => {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "alternativa";

    const letra = document.createElement("span");
    letra.className = "letra";
    letra.textContent = String.fromCharCode(65 + indice);

    const texto = document.createElement("span");
    texto.textContent = alternativa;

    botao.append(letra, texto);

    botao.addEventListener("click", () => {
      if (respondida) return;

      respostaSelecionada = alternativa;

      document.querySelectorAll(".alternativa").forEach(item => {
        item.classList.remove("selecionada");
      });

      botao.classList.add("selecionada");
      btnConfirmar.disabled = false;
    });

    elementoAlternativas.appendChild(botao);
  });
}

function confirmarResposta() {
  if (respostaSelecionada === null || respondida) return;

  respondida = true;

  const dados = perguntas[perguntaAtual];
  const acertou = respostaSelecionada === dados.resposta;

  if (acertou) {
    acertos++;
  }

  document.querySelectorAll(".alternativa").forEach(botao => {
    const texto = botao.textContent.slice(1).trim();

    botao.disabled = true;

    if (texto === dados.resposta) {
      botao.classList.add("correta");
    } else if (texto === respostaSelecionada) {
      botao.classList.add("errada");
    }
  });

  elementoPontuacao.textContent = `${acertos} acertos`;

  elementoFeedback.className =
    `feedback mostrar ${acertou ? "acerto" : "erro"}`;

  elementoFeedback.textContent = acertou
    ? `Resposta correta! ${dados.explicacao}`
    : `Resposta incorreta. A resposta correta é ${dados.resposta}. ${dados.explicacao}`;

  btnConfirmar.hidden = true;
  btnProxima.hidden = false;

  btnProxima.textContent =
    perguntaAtual === perguntas.length - 1
      ? "Ver resultado"
      : "Próxima pergunta →";
}

function proximaPergunta() {
  if (!respondida) return;

  perguntaAtual++;

  if (perguntaAtual < perguntas.length) {
    carregarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  areaQuiz.hidden = true;
  areaResultado.hidden = false;

  document.getElementById("resultado-pontos").textContent =
    `${acertos} de ${perguntas.length}`;

  let mensagem;

  if (acertos === 3) {
    mensagem = "Excelente! Você identificou todas as planificações corretamente.";
  } else if (acertos === 2) {
    mensagem = "Muito bem! Você demonstrou um bom conhecimento sobre as planificações.";
  } else if (acertos === 1) {
    mensagem = "Bom começo! Continue explorando os sólidos geométricos para aprender ainda mais.";
  } else {
    mensagem = "Não desanime! Explore novamente os sólidos geométricos e tente mais uma vez.";
  }

  document.getElementById("mensagem-resultado").textContent = mensagem;
}

function reiniciarQuiz() {
  perguntaAtual = 0;
  acertos = 0;
  respostaSelecionada = null;
  respondida = false;

  areaResultado.hidden = true;
  areaQuiz.hidden = false;

  carregarPergunta();
}

btnConfirmar.addEventListener("click", confirmarResposta);
btnProxima.addEventListener("click", proximaPergunta);

document.getElementById("btn-refazer").addEventListener("click", reiniciarQuiz);

carregarPergunta();
