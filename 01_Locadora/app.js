const inputFilme = document.getElementById('inputFilme');
const inputTempo = document.getElementById('inputTempo');
const btnConverter = document.getElementById('btnConverter');
const outFilme = document.getElementById('outFilme');
const outTempo = document.getElementById('outTempo');

function exibirFilme() {
    
    const titulo = inputFilme.value;
    const duracaoMinutos = parseInt(inputTempo.value);

    
    if (!titulo || isNaN(duracaoMinutos) || duracaoMinutos <= 0) {
        alert("Por favor, insira um título válido e uma duração em minutos maior que zero.");
        return;
    }

    
    const horas = Math.floor(duracaoMinutos / 60);
    const minutos = duracaoMinutos % 60;

    
    console.log(`Título: ${titulo}`);
    console.log(`Duração: ${horas} horas e ${minutos} minutos`);
}


btnConverter.addEventListener("click", exibirFilme);
       

