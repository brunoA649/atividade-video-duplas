const inputPrecoPorQuilo = document.getElementById('inputPrecoPorQuilo');
const inputPeso = document.getElementById('inputPeso');
const btnPreco = document.getElementById('btnPreco');
const outTotalAPagar = document.getElementById('outTotalAPagar');


function calcularPreco() {
    
    const precoPorQuilo = parseFloat(inputPrecoPorQuilo.value);
    const pesoEmGramas = parseFloat(inputPeso.value);

    
    if (isNaN(precoPorQuilo) || isNaN(pesoEmGramas) || precoPorQuilo <= 0 || pesoEmGramas <= 0) {
        console.log("Por favor, insira valores válidos para o preço por quilo e o peso.");
        return;
    }


    const pesoEmQuilos = pesoEmGramas / 1000;


    const valorTotal = precoPorQuilo * pesoEmQuilos;

    console.log(`Preço por quilo: R$ ${precoPorQuilo}`);
    console.log(`Consumo em gramas: ${pesoEmGramas}g`);
    console.log(`Valor total a pagar: R$ ${valorTotal}`);
}


btnPreco.addEventListener('click', calcularPreco);
