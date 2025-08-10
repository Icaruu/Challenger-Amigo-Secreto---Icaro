//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.


// Variavel de tipo array para armazenar nomes dos amigos:
let amigos = [];

// Variavel para os nomes do Input


//Função para adicionar amigos
function adicionarAmigos() {   
let  campoAmigos = document.getElementById ('amigo').value;

    if (campoAmigos == '') {
        alert('Por Favor, Insira Um Nome !');
        campoAmigos.focus();  
        return;
    }
    if (amigos.includes(campoAmigos)) {
        alert('Esse Nome Já Foi Registrado, Insira Outro Amigo.');
        campoAmigos.focus();
        return;
    }
 // Push para add mais elementos no array
    amigos.push(campoAmigos);
    document.getElementById('listaAmigos').innerHTML += `<li>${campoAmigos}</li>`;
    document.getElementById('amigo').value = '';
    document.getElementById('amigo').focus();
}

//Função para sortear a lista de amigos 
  function sortearAmigo(){
    let resultado = document.getElementById('resultado');
        resultado.innerHTML = '';

    if (amigos.length < 3) { resultado.innerHTML = 'É Preciso Ao Menos Três Amigos Para Começar o Sorteio';  

  } else {

    let amigoEscolhido = amigos[Math.floor(Math.random() * amigos.length)]; 
      resultado.innerHTML = `O Amigo sorteado foi: <strong>${amigoEscolhido}</strong>`;
      document.getElementById('amigo').focus();
      return;

   }
 }
//  Ativa Enter para Adicionar
   document.getElementById('amigo').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        adicionarAmigos();
    }
});
