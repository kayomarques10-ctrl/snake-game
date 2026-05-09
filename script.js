const tela = document.getElementById("tela");
const ctx = tela.getContext("2d");
const placar = document.getElementById("placar");
const mensagem = document.getElementById("mensagem");

const TAMANHO = 20; // tamanho de cada quadrado
const COLUNAS = tela.width / TAMANHO;  // 20 colunas
const LINHAS = tela.height / TAMANHO;  // 20 linhas

// --- Estado do jogo ---
let cobra, direcao, proximaDirecao, comida, pontos, intervalo, jogando;

function iniciar() {
  cobra = [{ x: 10, y: 10 }]; // começa no centro
  direcao = { x: 1, y: 0 };   // movendo para direita
  proximaDirecao = { x: 1, y: 0 };
  pontos = 0;
  jogando = true;
  placar.textContent = "Pontos: 0";
  mensagem.textContent = "Use as setas do teclado para mover";
  gerarComida();
  clearInterval(intervalo);
  intervalo = setInterval(loop, 250); // velocidade: 150ms por passo
}

function gerarComida() {
  comida = {
    x: Math.floor(Math.random() * COLUNAS),
    y: Math.floor(Math.random() * LINHAS)
  };
}

function loop() {
  direcao = proximaDirecao;

  // Nova cabeça
  const cabeca = {
    x: cobra[0].x + direcao.x,
    y: cobra[0].y + direcao.y
  };

  // Bateu na parede?
  if (cabeca.x < 0 || cabeca.x >= COLUNAS || cabeca.y < 0 || cabeca.y >= LINHAS) {
    return fimDeJogo();
  }

  // Bateu em si mesma?
  if (cobra.some(s => s.x === cabeca.x && s.y === cabeca.y)) {
    return fimDeJogo();
  }

  cobra.unshift(cabeca); // adiciona nova cabeça

  // Comeu a comida?
  if (cabeca.x === comida.x && cabeca.y === comida.y) {
    pontos++;
    placar.textContent = "Pontos: " + pontos;
    gerarComida();
  } else {
    cobra.pop(); // remove o rabo só se não comeu
  }

  desenhar();
}

function desenhar() {
  // Limpa a tela
  ctx.fillStyle = "#0f3460";
  ctx.fillRect(0, 0, tela.width, tela.height);

  // Desenha a comida
  ctx.fillStyle = "#ff4757";
  ctx.fillRect(comida.x * TAMANHO, comida.y * TAMANHO, TAMANHO - 2, TAMANHO - 2);

  // Desenha a cobra
  cobra.forEach((seg, i) => {
    ctx.fillStyle = i === 0 ? "#00ff88" : "#00cc66"; // cabeça mais clara
    ctx.fillRect(seg.x * TAMANHO, seg.y * TAMANHO, TAMANHO - 2, TAMANHO - 2);
  });
}

function fimDeJogo() {
  clearInterval(intervalo);
  jogando = false;
  mensagem.textContent = `💀 Fim de jogo! ${pontos} pontos — pressione Enter para jogar de novo`;
}

// --- Controles ---
document.addEventListener("keydown", (e) => {
  if (!jogando && e.key === "Enter") return iniciar();

  const teclas = {
    ArrowUp:    { x: 0, y: -1 }, //seta cima
    ArrowDown:  { x: 0, y:  1 }, // seta baixo
    ArrowLeft:  { x: -1, y: 0 }, // seta esquerda
    ArrowRight: { x:  1, y: 0 }, // seta direita

    w: { x: 0, y: -1 },   // W = cima
    s: { x: 0, y:  1 },   // S = baixo
    a: { x: -1, y: 0 },   // A = esquerda
    d: { x:  1, y: 0 },   // D = direita
  };

  const nova = teclas[e.key];
  // Impede de virar 180° (direção oposta)
  if (nova && (nova.x !== -direcao.x || nova.y !== -direcao.y)) {
    proximaDirecao = nova;
  }
});

// Inicia o jogo!
iniciar();