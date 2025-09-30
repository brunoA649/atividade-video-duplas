const inputPrecoPorMin = document.getElementById('inputPrecoPorMin');
const inputTempoDeUso = document.getElementById('inputTempoDeUso');
const btnCalcular = document.getElementById('btnCalcular');
const outResultado = document.getElementById('outResultado');

function calcularValorTotal() {
    let precoStr = inputPrecoPorMin.value.trim();
    let tempoStr = inputTempoDeUso.value.trim();
    
    
    precoStr = precoStr.replace(/\./g, '').replace(',', '.');
    tempoStr = tempoStr.replace(/\./g, '').replace(',', '.');
    
    if (!precoStr || !tempoStr) {
        console.log("Por favor, insira o valor por 15min e o tempo de uso.");
        return;
    }
    
    const precoPor15Min = parseFloat(precoStr);
    const tempoMinutos = parseFloat(tempoStr);
    
    if (isNaN(precoPor15Min) || isNaN(tempoMinutos) || precoPor15Min <= 0 || tempoMinutos < 0) {
        console.log("Por favor, insira valores válidos (preço maior que zero e tempo não negativo).");
        return;
    }
    
   
    const blocosDe15Min = Math.ceil(tempoMinutos / 15);
    
   
    const valorTotal = precoPor15Min * blocosDe15Min;
    
   
    const valorFormatado = valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
   
    outResultado.textContent = `Valor total a pagar: R$ ${valorFormatado}`;
}

btnCalcular.addEventListener('click', calcularValorTotal);