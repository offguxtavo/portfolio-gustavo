// Seleciona o formulário pelo ID que criamos no HTML
const formulario = document.getElementById('meuFormulario');

// "Escuta" o momento em que o usuário clica em enviar
formulario.addEventListener('submit', function(event) {
    
    // Impede a página de recarregar (comportamento padrão de formulários)
    event.preventDefault();

    // Pega os valores que o usuário digitou
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Se tudo estiver preenchido corretamente, mostra a mensagem de sucesso
    if (nome !== "" && email !== "" && mensagem !== "") {
        alert("Mensagem enviada com sucesso!"); // Exibe o alerta na tela
        formulario.reset(); // Limpa os campos do formulário
    }
});