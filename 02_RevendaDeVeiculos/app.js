const inputCarro = document.getElementById('inputCarro');
const inputPreco = document.getElementById('inputPreco');
const btnCalcularPreco = document.getElementById('btnCalcularPreco');
const outNomeDoCarro = document.getElementById('outNomeDoCarro');
const outValorDaEntrada = document.getElementById('outValorDaEntrada');
const outValorDasParcelas = document.getElementById('outValorDasParcelas');

function formatarMoeda(valor) {
    
    return valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function calcularPrecoVeiculo() {
    const modelo = inputCarro.value.trim();
    let precoStr = inputPreco.value.trim();
    
   
    precoStr = precoStr.replace(/\./g, '').replace(',', '.');
    
    if (!modelo || !precoStr) {
        console.log("Por favor, insira o modelo do carro e o preço.");
        return;
    }
    
    const preco = parseFloat(precoStr);
    
    if (isNaN(preco) || preco <= 0) {
        console.log("Por favor, insira um preço válido maior que zero.");
        return;
    }
    
    const entrada = preco * 0.5;
    const saldo = preco - entrada;
    const parcela = saldo / 12;
    
    console.log(`Modelo do veículo: ${modelo}`);
    console.log(`Valor da entrada (50%): R$ ${formatarMoeda(entrada)}`);
    console.log(`Valor de cada parcela (12x): R$ ${formatarMoeda(parcela)}`);
    
    outNomeDoCarro.textContent = modelo;
    outValorDaEntrada.textContent = `R$ ${formatarMoeda(entrada)}`;
    outValorDasParcelas.textContent = `R$ ${formatarMoeda(parcela)}`;
}

btnCalcularPreco.addEventListener('click', calcularPrecoVeiculo);