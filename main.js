// document.addEventListener('DOMContentLoaded', function(){
//     document.getElementById('btn-buscar-cep').addEventListener('click', function(){
//         const xhttp = new XMLHttpRequest();
//         const cep = document.getElementById('cep').value;
//         const endpoint = `https://viacep.com.br/ws/${cep}/json`;

//         xhttp.open('GET', endpoint);
//         xhttp.send();
//     })
// })

///////////////////////////////////////////////////////////////////////////////////

// $(document).ready(function() {
//     $('#cep').mask('00000-000')

//     $('#btn-buscar-cep').click(function() {
//         const cep = $('#cep').val();
//         const endpoint = `https://viacep.com.br/ws/${cep}/json`;
//         const botao = $(this);
//         $(botao).find('i').addClass('d-none');
//         $(botao).find('span').removeClass('d-none');

//         $.ajax(endpoint).done(function(resposta) {
//             const logradouro = resposta.logradouro;
//             const bairro = resposta.bairro;
//             const cidade = resposta.localidade;
//             const estado = resposta.estado; // ou uf
//             const endereco = `${logradouro}, ${bairro} - ${cidade} - ${estado}`;
//             $('#endereco').val(endereco);

//             setTimeout(function() {
//                 $(botao).find('i').removeClass('d-none');
//                 $(botao).find('span').addClass('d-none');
//             }, 1000);
            
//         })
//     })
// })

////////////////////////////////////////////////////////////////////////////////////////////////////

$(document).ready(function() {
    $('#cep').mask('00000-000')

    $('#btn-buscar-cep').click(function() {
        const cep = $('#cep').val();
        const endpoint = `https://viacep.com.br/ws/${cep}/json`;
        const botao = $(this);
        $(botao).find('i').addClass('d-none');
        $(botao).find('span').removeClass('d-none');

        fetch(endpoint).then(function(resposta) {
            return resposta.json()
        })
        .then(function(json){
            const logradouro = json.logradouro;
            const bairro = json.bairro;
            const cidade = json.localidade;
            const estado = json.estado; // ou uf
            const endereco = `${logradouro}, ${bairro} - ${cidade} - ${estado}`;
            $('#endereco').val(endereco);
        })
        .catch(function(erro) {
            window.alert('ai ai ai las cucarachas!!!')
        })
        .finally(function() {
            setTimeout(function() {
                $(botao).find('i').removeClass('d-none');
                $(botao).find('span').addClass('d-none');
            }, 1000);
        })
    })

    $('#formulario-pedido').submit(function(evento) {
        evento.preventDefault()

        if ($('#nome').val().length == 0) {
            throw new Error('Digite o nome');
        }
    })
})





// function cumprimentar(nomeDaPessoa) {
//     console.log("Olá, " + nomeDaPessoa + "!");
// }
// cumprimentar("Ana");      // "Olá, Ana!"
// cumprimentar("Carlos");  // "Olá, Carlos!"