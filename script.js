const form = document.getElementById('form-comparacao');
const campoA = document.getElementById('campo-a');
const campoB = document.getElementById('campo-b');
const mensagem = document.getElementById('mensagem');

form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const valorA = campoA.valueAsNumber;
    const valorB = campoB.valueAsNumber;

    if (valorB > valorA) {
        mensagem.textContent = 'Formulário válido: B é maior que A.';
    } else {
        mensagem.textContent = 'Formulário inválido: B precisa ser maior que A.';
    }
});
