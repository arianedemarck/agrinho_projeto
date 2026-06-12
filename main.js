// Variáveis de estado do Jogo
let moedas = 100;
let sustentabilidade = 50;
let possuiPainelSolar = false;

// Elementos da Interface (DOM)
const txtMoedas = document.getElementById('moedas');
const txtSustentabilidade = document.getElementById('sustentabilidade');
const txtMensagem = document.getElementById('mensagem-status');

const btnColher = document.getElementById('btn-colher');
const btnBiologico = document.getElementById('btn-upgrade-biologico');
const btnSolar = document.getElementById('btn-upgrade-solar');
const btnQuimico = document.getElementById('btn-upgrade-quimico');

// Função para atualizar as informações na tela
function atualizarInterface() {
    txtMoedas.textContent = `R$ ${moedas}`;
    txtSustentabilidade.textContent = `${sustentabilidade}%`;

    // Valida se o jogador quebrou a sustentabilidade (Derrota)
    if (sustentabilidade <= 0) {
        finalizarJogo(false, "Sua fazenda faliu ecologicamente! O solo ficou tóxico e nada mais cresce.");
        return;
    }

    // Valida se o jogador atingiu a meta sustentável (Vitória)
    if (sustentabilidade >= 100 && moedas >= 300) {
        finalizarJogo(true, "Parabéns! Você criou um Agro Forte e Perfeitamente Sustentável. Ganhou o Concurso!");
        return;
    }

    // Habilita ou desabilita botões baseado no dinheiro disponível
    btnBiologico.disabled = moedas < 50;
    btnSolar.disabled = moedas < 150 || possuiPainelSolar;
    btnQuimico.disabled = moedas < 30;

    if (possuiPainelSolar) {
        btnSolar.textContent = "Adquirido";
    }
}

// Ação: Colher Safra básica
btnColher.addEventListener('click', () => {
    moedas += 10;
    txtMensagem.textContent = "Safra colhida! +R$ 10 na conta.";
    atualizarInterface();
});

// Upgrade 1: Controle Biológico
btnBiologico.addEventListener('click', () => {
    if (moedas >= 50) {
        moedas -= 50;
        sustentabilidade = Math.min(sustentabilidade + 10, 100); // Máximo 100%
        txtMensagem.textContent = "Vespinhas liberadas! Pragas eliminadas e meio ambiente protegido.";
        atualizarInterface();
    }
});

// Upgrade 2: Painéis Solares (Renda Passiva)
btnSolar.addEventListener('click', () => {
    if (moedas >= 150 && !possuiPainelSolar) {
        moedas -= 150;
        possuiPainelSolar = true;
        txtMensagem.textContent = "Painéis instalados! Agora você ganha energia limpa e dinheiro constante.";
        atualizarInterface();

        // Inicia a renda passiva: Adiciona R$ 5 a cada 3 segundos
        setInterval(() => {
            if (sustentabilidade > 0) {
                moedas += 5;
                atualizarInterface();
            }
        }, 3000);
    }
});

// Escolha Consequência: Defensivo Químico Pesado
btnQuimico.addEventListener('click', () => {
    if (moedas >= 30) {
        moedas -= 30;
        moedas += 40; // Dá lucro rápido
        sustentabilidade -= 20; // Prejudica a natureza
        txtMensagem.textContent = "Alerta! Você eliminou as pragas rápido, mas contaminou os lençóis freáticos.";
        atualizarInterface();
    }
});

// Função de fim de jogo
function finalizarJogo(vitoria, texto) {
    txtMensagem.textContent = texto;
    btnColher.disabled = true;
    btnBiologico.disabled = true;
    btnSolar.disabled = true;
    btnQuimico.disabled = true;

    if (vitoria) {
        txtMensagem.style.color = "#2e7d32";
        txtMensagem.style.fontWeight = "bold";
    } else {
        txtMensagem.style.color = "#c62828";
        txtMensagem.style.fontWeight = "bold";
    }
}

// Inicialização
atualizarInterface();