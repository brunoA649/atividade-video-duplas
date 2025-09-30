const inputMedicamento = document.getElementById('inputMedicamento');
const inputPrecoDoMedicamento = document.getElementById('inputPrecoDoMedicamento');
const btnPreco = document.getElementById('btnPreco');
const outNomeDoMedicamento = document.getElementById('outNomeDoMedicamento');
const outPrecoDaPromocao = document.getElementById('outPrecoDaPromocao');

function calcularPromocao(medicamento, preco) {
    const valorTotal = preco * 2;
    const desconto = valorTotal - Math.floor(valorTotal); 
    const valorPromocional = valorTotal - desconto;

    return `Promoção de ${medicamento}: Leve 2 por R$ ${valorPromocional.toFixed(2)}`;
}

btnPreco.addEventListener('click', () => {
    const medicamento = inputMedicamento.value;
    const preco = parseFloat(inputPrecoDoMedicamento.value);

    if (!medicamento || isNaN(preco) || preco <= 0) {
        console.log("Por favor, insira uma descrição válida e um preço maior que zero.");
        return;
    }

    const mensagem = calcularPromocao(medicamento, preco);
    console.log(mensagem);
});