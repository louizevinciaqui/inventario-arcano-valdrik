/*
    Projeto: Sistema de Inventário Arcano de Valdrik
    Alunos:
*/

// ==========================
// CLASSE ITEM
// ==========================

class Item {

    constructor(
        id,
        nome,
        preco,
        categoria,
        quantidade,
        imagem
    ){

        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.imagem = imagem;
    }

    calcularSubtotal(){
        return this.preco * this.quantidade;
    }
}

// ==========================
// INVENTÁRIO ORIGINAL
// ==========================

const inventarioOriginal = [

    new Item(
        1,
        "Espada de Aço Valiriano",
        500,
        "Armas",
        1,
        "2.jpg"
    ),

    new Item(
        2,
        "Escudo de Carvalho",
        180,
        "Defesa",
        4,
        "3.jpg"
    ),

    new Item(
        3,
        "Poção de Cura Maior",
        50,
        "Poções",
        10,
        "4.jpg"
    ),

    new Item(
        4,
        "Elixir de Mana Azul",
        75,
        "Poções",
        2,
        "5.jpg"
    )

];

// Array usado na tela
let mochilaExibicao = [...inventarioOriginal];

// ==========================
// ELEMENTOS
// ==========================

const inventarioContainer =
document.getElementById("inventarioContainer");

const resultado =
document.getElementById("resultado");

const painelJanela =
document.getElementById("painelJanela");

const formItem =
document.getElementById("formItem");

// ==========================
// RESIZE
// ==========================

function atualizarDimensoes(){

    painelJanela.textContent =
    `Largura: ${window.innerWidth}px | Altura: ${window.innerHeight}px`;
}

window.onresize = atualizarDimensoes;

atualizarDimensoes();

// ==========================
// RENDERIZAÇÃO COM FOREACH
// ==========================

function desenharMochilaNaTela(arrayItens){

    inventarioContainer.innerHTML = "";

    arrayItens.forEach(item => {

        const card =
        document.createElement("div");

        // IF OBRIGATÓRIO

        if(item.quantidade < 3){
            card.classList.add("critico");
        }

        card.classList.add("card");

        // TERNÁRIO OBRIGATÓRIO

        const alerta =
        item.quantidade < 3
        ? `<span class="tag">ACABANDO!</span>`
        : "";

        card.innerHTML = `

            <img
                src="${item.imagem}"
                alt="${item.nome}"
            >

            <div class="card-conteudo">

                <h2>${item.nome}</h2>

                <p>Categoria: ${item.categoria}</p>

                <p>Preço: ${item.preco.toFixed(2)} ouro</p>

                <p>Quantidade: ${item.quantidade}</p>

                <p>
                    Subtotal:
                    ${item.calcularSubtotal().toFixed(2)}
                </p>

                ${alerta}

            </div>

        `;

        inventarioContainer.appendChild(card);
    });
}

desenharMochilaNaTela(mochilaExibicao);

// ==========================
// FORMULÁRIO
// ==========================

formItem.addEventListener("submit", function(event){

    event.preventDefault();

    const nome =
    document.getElementById("nome").value;

    const preco =
    Number(document.getElementById("preco").value);

    const categoria =
    document.getElementById("categoria").value;

    const quantidade =
    Number(document.getElementById("quantidade").value);

    const imagem =
    document.getElementById("imagem").value;

    const novoItem = new Item(

        Date.now(),

        nome,

        preco,

        categoria,

        quantidade,

        imagem
    );

    mochilaExibicao.push(novoItem);

    desenharMochilaNaTela(
        mochilaExibicao
    );

    formItem.reset();
});

// ==========================
// MAP
// ==========================

document
.getElementById("btnDesconto")
.addEventListener("click", () => {

    mochilaExibicao =
    mochilaExibicao.map(item => {

        return new Item(
            item.id,
            item.nome,
            Number((item.preco * 0.9).toFixed(2)),
            item.categoria,
            item.quantidade,
            item.imagem
        );

    });

    desenharMochilaNaTela(
        mochilaExibicao
    );

});

// ==========================
// FILTER
// ==========================

document
.getElementById("btnFiltro")
.addEventListener("click", () => {

    const pocoes =

    mochilaExibicao.filter(item =>
        item.categoria === "Poções"
    );

    desenharMochilaNaTela(
        pocoes
    );
});

// ==========================
// RESET
// ==========================

document
.getElementById("btnReset")
.addEventListener("click", () => {

    mochilaExibicao =
    [...inventarioOriginal];

    desenharMochilaNaTela(
        mochilaExibicao
    );

});

// ==========================
// FOR CLÁSSICO + &&
// ==========================

document
.getElementById("btnOuro")
.addEventListener("click", () => {

    if(
        mochilaExibicao.length > 0 &&
        window.innerWidth > 480
    ){

        let total = 0;

        for(
            let i = 0;
            i < mochilaExibicao.length;
            i++
        ){

            total +=
            mochilaExibicao[i]
            .calcularSubtotal();

        }

        resultado.classList.remove("erro");

        resultado.textContent =
        `💰 Valor Total: ${total.toFixed(2)} ouro`;

    }
    else{

        resultado.classList.add("erro");

        resultado.textContent =
        "Erro: Tela muito pequena para abrir o baú!";
    }

});