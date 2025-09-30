const inputProduto = document.getElementById('inputProduto');
const inputPrecoDoProduto = document.getElementById('inputPrecoDoProduto');
const btnPreco = document.getElementById('btnPreco');
const outPromocao = document.getElementById('outPromocao');
const outPrecoDoProduto3 = document.getElementById('outPrecoDoProduto3');

function calcularPromocao() {
    const produto = inputProduto.value.trim();
    let precoStr = inputPrecoDoProduto.value.trim();
    
    
    precoStr = precoStr.replace(/\./g, '').replace(',', '.');
    
    if (!produto || !precoStr) {
        console.log("Por favor, insira o produto e o preço.");
        return;
    }
    
    const preco = parseFloat(precoStr);
    
    if (isNaN(preco) || preco <= 0) {
        console.log("Por favor, insira um preço válido maior que zero.");
        return;
    }
    
    const precoComDesconto = preco * 0.5;
    const total3Unidades = precoComDesconto * 3;
    

    outPromocao.textContent = `Promoção: 50% de desconto em cada ${produto} na compra de 3 unidades!`;
    outPrecoDoProduto3.textContent = `Preço total para 3 ${produto}: R$ ${total3Unidades.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

btnPreco.addEventListener('click', calcularPromocao);