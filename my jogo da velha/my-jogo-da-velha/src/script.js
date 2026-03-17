let jogadorAtual = "X";
let jogoAtivo = true;
let estadoJogo = ["", "", "", "", "", "", "", "", ""];
let vitoriasX = 0;
let vitoriasO = 0;

const condicoesVitoria = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const celulas = document.querySelectorAll('.celula');
const statusTexto = document.getElementById('status');
const pontosXTexto = document.getElementById('pontosX');
const pontosOTexto = document.getElementById('pontosO');

celulas.forEach(celula => celula.addEventListener('click', aoClicar));

function aoClicar(e) {
    const index = e.target.getAttribute('data-index');
    if (estadoJogo[index] !== "" || !jogoAtivo) return;

    estadoJogo[index] = jogadorAtual;
    e.target.innerText = jogadorAtual;
    
    verificarResultado();
}

function verificarResultado() {
    let rodadaVencida = false;
    for (let condicao of condicoesVitoria) {
        let [a, b, c] = condicao;
        if (estadoJogo[a] && estadoJogo[a] === estadoJogo[b] && estadoJogo[a] === estadoJogo[c]) {
            rodadaVencida = true;
            break;
        }
    }

    if (rodadaVencida) {
        statusTexto.innerText = `Jogador ${jogadorAtual} venceu!`;
        atualizarPlacar();
        jogoAtivo = false;
        return;
    }

    if (!estadoJogo.includes("")) {
        statusTexto.innerText = "Empate!";
        return;
    }

    jogadorAtual = jogadorAtual === "X" ? "O" : "X";
    statusTexto.innerText = `Vez do Jogador ${jogadorAtual}`;
}

function atualizarPlacar() {
    if (jogadorAtual === "X") {
        vitoriasX++;
        pontosXTexto.innerText = vitoriasX;
    } else {
        vitoriasO++;
        pontosOTexto.innerText = vitoriasO;
    }
}

function reiniciarJogo() {
    jogadorAtual = "X";
    jogoAtivo = true;
    estadoJogo = ["", "", "", "", "", "", "", "", ""];
    statusTexto.innerText = "Vez do Jogador X";
    celulas.forEach(celula => celula.innerText = "");
}

function resetarPlacar() {
    vitoriasX = 0;
    vitoriasO = 0;
    document.getElementById('pontosX').innerText = "0";
    document.getElementById('pontosO').innerText = "0";
    reiniciarJogo(); // Limpa o tabuleiro também
}