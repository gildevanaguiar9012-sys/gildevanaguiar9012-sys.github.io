const btnTema = document.querySelector('#btn-tema');
const body = document.body;

function alternarTema() {
    body.classList.toggle('dark-theme');

    // Alterna o texto do botão conforme o tema
    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = "Claro";
    } else {
        btnTema.innerText = "Escuro";
    }
}

btnTema.addEventListener('click', alternarTema);

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');

    container.innerHTML = "";

    const meusProjetos = [
        titulo, "Projeto 01 - Portfólio Pessoal",
        descrição, "Minimo Produto Viável (MVP)",
        link: "https://github.com/gildevanaguiar9012-sys", 
    ];

    meusProjetos.forEach(projeto => {
        const cardHTML = `
             <article class="card-projeto">
                 <h3>${projeto.titulo}</h3>
                 <p>${projeto.descricao}</p>
                 <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
                </article>
        `;
        container.innerHTML += cardHTML;
    });
}

renderizarProjetos();