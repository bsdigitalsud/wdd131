
const formulario = document.querySelector("#form-simulacao");
const campoValor = document.querySelector("#valor-boleto");
const campoParcelas = document.querySelector("#parcelas");
const resultado = document.querySelector("#resultado");

// Recupera o histórico salvo no navegador
let historico = JSON.parse(localStorage.getItem("historicoSimulacoes")) || [];

// Cria a área do histórico
const areaHistorico = document.createElement("div");
areaHistorico.id = "historico";
document.querySelector("main").appendChild(areaHistorico);

// Formata valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Exibe o histórico
function mostrarHistorico() {
    if (historico.length === 0) {
        areaHistorico.innerHTML = `
            <h3>Histórico de simulações</h3>
            <p>Nenhuma simulação realizada ainda.</p>
        `;
        return;
    }

    areaHistorico.innerHTML = `
        <h3>Histórico de simulações</h3>
        <button id="limpar-historico" type="button">
            🗑 Limpar histórico
        </button>

        ${historico.map((simulacao) => `
            <div>
                <p><strong>Data:</strong> ${simulacao.data}</p>
                <p><strong>Valor do boleto:</strong> ${formatarMoeda(simulacao.valorBoleto)}</p>
                <p><strong>Parcelas:</strong> ${simulacao.quantidadeParcelas}x</p>
                <p><strong>Taxa de serviço e juros:</strong> ${simulacao.taxa}%</p>
                <p><strong>Total com taxas:</strong> ${formatarMoeda(simulacao.valorTotal)}</p>
                <p><strong>Valor de cada parcela:</strong> ${formatarMoeda(simulacao.valorParcela)}</p>
                <hr>
            </div>
        `).join("")}
    `;

    document.querySelector("#limpar-historico")
        .addEventListener("click", limparHistorico);
}

// Limpa o histórico
function limparHistorico() {
    const confirmar = confirm(
        "Deseja realmente apagar todo o histórico de simulações?"
    );

    if (confirmar) {
        historico = [];
        localStorage.removeItem("historicoSimulacoes");
        mostrarHistorico();
    }
}

// Realiza a simulação
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const valorBoleto = Number(campoValor.value);
    const quantidadeParcelas = Number(campoParcelas.value);

    if (valorBoleto <= 0 || quantidadeParcelas <= 0) {
        resultado.textContent = "Informe valores válidos para continuar.";
        return;
    }

    const taxaJuros = 0.02;
    const taxaTotal = taxaJuros * quantidadeParcelas;
    const juros = valorBoleto * taxaTotal;
    const valorTotal = valorBoleto + juros;
    const valorParcela = valorTotal / quantidadeParcelas;

    // Exibe o resultado da simulação
    resultado.innerHTML = `
        <div class="cartao-resultado">
            <h3>Resultado da simulação</h3>

            <p>Valor do boleto: ${formatarMoeda(valorBoleto)}</p>
            <p>Taxa de serviço e juros: ${(taxaTotal * 100).toFixed(0)}%</p>
            <p>Valor dos juros: ${formatarMoeda(juros)}</p>

            <div class="total-simulacao">
                <span>Valor total com taxas</span>
                <strong>${formatarMoeda(valorTotal)}</strong>
            </div>

            <div class="parcela-simulacao">
                <span>${quantidadeParcelas}x de</span>
                <strong>${formatarMoeda(valorParcela)}</strong>
            </div>
        </div>
    `;

    // Cria um objeto com os dados da simulação
    const novaSimulacao = {
        valorBoleto: valorBoleto,
        quantidadeParcelas: quantidadeParcelas,
        taxa: (taxaTotal * 100).toFixed(0),
        juros: juros,
        valorTotal: valorTotal,
        valorParcela: valorParcela,
        data: new Date().toLocaleString("pt-BR")
    };

    // Adiciona ao histórico
    historico.unshift(novaSimulacao);

    // Salva no navegador
    localStorage.setItem(
        "historicoSimulacoes",
        JSON.stringify(historico)
    );

    // Atualiza o histórico na tela
    mostrarHistorico();
});

// Exibe o histórico ao abrir a página
mostrarHistorico();

