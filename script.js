const piadaElemento = document.getElementById('piada');
const botao = document.getElementById('botao');


function carregarPiada() {
   fetch('https://official-joke-api.appstop.com/random_joke')
       .then(res => res.json()) // converte para JSON
       .then(dados => {
        piadaElemento.textContent = ´${dados.setup} - ${dados.punchline}`;
       })
        .catch(() => {
            piadaElemento.textContent = 'Ops! Não conseguir carregar a piada.';
});
}

botao.addEventListener('click', carregarPiada);

// Mostrar uma piada ao abrir o site
carregarPiada();