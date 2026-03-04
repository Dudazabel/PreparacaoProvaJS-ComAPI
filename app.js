document.addEventListener("DOMContentLoaded", () =>{
    const page = window.location.pathname;

    if(page.includes("index.html") || page === "/"){
        buscarProdutos()
    }

    if(page.includes("detail.html")){
        detalhesProdutos()
    }

    if(page.includes("menu.html")){
        listarProdutos()
        filtroCategorias()
    }
});

async function buscarProdutos(){
    const sessao = document.getElementById("featured-list");

    try{
        const resposta = await fetch(`https://api.escuelajs.co/api/v1/products`)
        const listaProdutos = await resposta.json();
        const destaques = listaProdutos.slice(0,3);
        
        sessao.innerHTML = "";

        destaques.forEach(produto => {
        sessao.innerHTML += 
            `<article class="card placeholder-card">
            <div class="card-img-wrapper">
                <img src="${produto.images[0]}" alt="${produto.title}" class="card-img">
            </div>
            <div class="card-content">
                <span class="card-category">${produto.category.name}</span>
                <h3 class="card-title">${produto.title}</h3>
                <div class="card-footer">
                <span class="card-price">${produto.price.toFixed(2)}</span>
                <a href="detail.html?id=${produto.id}" class="btn-primary btn-small">Ver Detalhes</a>
                </div>
            </div>
            </article>`
        });

    }catch(error){
        sessao.innerHTML = "<p>Erro ao carregar produtos!</p>";
    }
}

async function listarProdutos(){
    const sessao = document.getElementById("products-list");

    try{
        const resposta = await fetch(`https://api.escuelajs.co/api/v1/products`)
        const listaProdutos = await resposta.json();
        
        sessao.innerHTML = "";

        listaProdutos.forEach(produto => {
            sessao.innerHTML += 
            `<article class="card placeholder-card">
            <div class="card-img-wrapper">
              <img src="${produto.images[0]}" alt="${produto.title}" class="card-img">
            </div>
            <div class="card-content">
              <span class="card-category">${produto.category.name}</span>
              <h3 class="card-title">${produto.title}.</h3>
              <div class="card-footer">
                <span class="card-price">${produto.price.toFixed(2)}</span>
                <a href="detail.html?id=${produto.id}" class="btn-primary btn-small">Ver Detalhes</a>
              </div>
            </div>
          </article>`
        })
    }catch(error){
        sessao.innerHTML = "<p>Erro ao carregar produtos</p>";
    }
}

async function filtroCategorias(){
    const select = document.getElementById("category-filter");
    const sessao = document.getElementById("products-list");

    try{
        const resposta = await fetch(`https://api.escuelajs.co/api/v1/categories`)
        const categorias = await resposta.json();

        categorias.forEach(categoria => {
            select.innerHTML += 
            `<option value = "${categoria.id}">
             ${categoria.name}
             </option>`;
        });

        select.addEventListener("change", async() => {
            const categoriaId = select.value;

            if(categoriaId === "all"){
                listarProdutos()
            }else{
                const resposta = await fetch (`https://api.escuelajs.co/api/v1/products/?categoryId=${categoriaId}`)
                const produtos = await resposta.json();

                sessao.innerHTML = "";

                produtos.forEach(produto => {
                    sessao.innerHTML += 
                    `<article class="card placeholder-card">
                        <div class="card-img-wrapper">
                        <img src="${produto.images[0]}" alt="${produto.title}" class="card-img">
                        </div>
                        <div class="card-content">
                        <span class="card-category">${produto.category.name}</span>
                        <h3 class="card-title">${produto.title}</h3>
                        <div class="card-footer">
                            <span class="card-price">${produto.price.toFixed(2)}</span>
                            <a href="detail.html?id=${produto.id}" class="btn-primary btn-small">Ver Detalhes</a>
                        </div>
                        </div>
                    </article>`
                })
            }
        })
    }catch(error){
        sessao.innerHTML = "<p>Erro ao carregar produtos!</p>"
    }
}

async function detalhesProdutos(){
    const parametro = new URLSearchParams(window.location.search);
    const id = parametro.get("id");

    const container = document.getElementById("product-detail");

    try{
        const resposta = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
        const produto = await resposta.json();

        container.innerHTML = 
        `<div class="detail-img">
                <img src="${produto.images[0]}" alt="${produto.title}">
            </div>
            <div class="detail-info">
                <span class="detail-category">${produto.category.name}</span>
                <h2>${produto.title}</h2>
                <p class="detail-price">R$ ${produto.price.toFixed(2)}</p>
                <p class="detail-description">${produto.description}</p>
            </div>`;

    }catch(error){
        container.innerHTML = "<p>Erro ao carregar produto!</p>";
    }
}

const toggleBtn = document.getElementById("theme-toggle");

if(toggleBtn){
    toggleBtn.addEventListener("click", () => {
        const html = document.documentElement;

        if(html.getAttribute("data-theme") === "light"){
            html.removeAttribute("data-theme");
            localStorage.setItem("theme", "dark");
        }else{
            html.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
        }
    });
}

