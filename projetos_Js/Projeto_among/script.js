const dgPalavras = [
    "casas",
    "pedra",
    "livro",
    "fruta",
    "torta",
    "carro",
    "nuvem",
    "verde",
    "campo",
    "festa",
    "mundo",
    "tempo",
    "chuva",
    "noite",
    "praia",
    "peixe",
    "carta",
    "porta",
    "areia",
    "sonho",
    "jogar",
    "amigo",
    "fotos",
    "focos",
    "fogos",
    "janta",
    "aluno",
    "aulas",
    "banco",
    "bolsa",
    "bicho",
    "bravo",
    "canto",
    "cerca",
    "claro",
    "cobra",
    "corpo",
    "dança",
    "dente",
    "doido",
    "falar",
    "feliz",
    "folha",
    "força",
    "fraco",
    "gatos",
    "gente",
    "grana",
    "hotel",
    "ideia",
    "jovem",
    "lápis",
    "leite",
    "lindo",
    "lugar",
    "maior",
    "massa",
    "medos",
    "menor",
    "metal",
    "morar",
    "morte",
    "motos",
    "muito",
    "natal",
    "navio",
    "negro",
    "novoS",
    "olhar",
    "ossos",
    "pagar",
    "papel",
    "parte",
    "passo",
    "pente",
    "perto",
    "poder",
    "ponto",
    "preto",
    "ratos",
    "reiNO",
    "rindo",
    "risos",
    "roupa",
    "saber",
    "salas",
    "santo",
    "sapos",
    "sinal",
    "sobre",
    "suave",
    "terra",
    "trigo",
    "valor",
    "vento",
    "vidas",
    "vinho",
    "viver",
    "vozes"
];

const dgBtnCloseD = document.querySelector(".dgBtnCloseD");

const dgBtnCloseV = document.querySelector(".dgBtnCloseV");

let dgContador = document.querySelector(".dgContador");

const dgCabecalho = document.querySelector(".dgCabecalho");

const dgJogo = document.querySelector(".dgJogo");

let dgContadorId=0;

const dgOverlay = document.querySelector(".dgOverlay");

const dgOverlayD = document.querySelector(".dgOverlayD");

let dgTentativas = document.querySelector(".dgTentativas");

const dgBtnResete=document.querySelector(".dgBtnResete");

const dgPalavra=document.querySelector(".dgPalavra");

const dgInput = document.querySelector(".dgInputText");

let dgBtnEnviar = document.querySelector(".dgBtnEnviar");

let dgQuadrado = document.querySelector(".dgCasa");

let dgLinha = document.querySelector(".dgLinha");

const dgTermo=document.querySelector(".dgTermo");

function dgSorteio(){ 
    let dgIndice =Math.floor(Math.random()*dgPalavras.length);
    dgPalavra.textContent=dgPalavras[dgIndice]
}
dgSorteio();

function dgCriarTermo(){
    for(let dgi=1;dgi<=6;dgi++){
        let dgLinha = document.createElement("div");
        dgLinha.classList.add("dgLinha");
        dgTermo.appendChild(dgLinha);
        for(let dgk=1;dgk<=5;dgk++){
            let dgQuadrado = document.createElement("div");
            dgQuadrado.classList.add("dgQuadrado");
            dgLinha.appendChild(dgQuadrado);    
        }
        dgContador.textContent=dgContadorId
    }
}

dgCriarTermo();

function dgVerificar(){
    
    let dgInputValue = dgInput.value;
    
    let dgLinha = dgTermo.children[dgContadorId]
    for(let dgConst = 0; dgConst <5; dgConst++) {
        let dgLetra = dgLinha.children[dgConst]
        dgLetra.textContent = dgInputValue[dgConst].toUpperCase() 
        if (dgInputValue[dgConst] == dgPalavra.textContent[dgConst]){
            dgLetra.classList.add("dgCerto")
            
        }else if(dgPalavra.textContent.includes(dgInputValue[dgConst]))
            dgLetra.classList.add("dgQuase")
        else{
            dgLetra.classList.add("dgError")
        }
    }
    dgContadorId++;
    if (dgInputValue == dgPalavra.textContent){
        dgOverlay.classList.add("dgAtivo")
        dgJogo.classList.add("dgDesativo")
        dgCabecalho.classList.add("dgDesativo")
    }
    else if(dgContadorId==6){
        if (dgInput.textContent == dgPalavra.textContent){
        dgOverlay.classList.add("dgAtivo")
        dgJogo.classList.add("dgDesativo")
        dgCabecalho.classList.add("dgDesativo")}
        else {
            dgOverlayD.classList.add("dgAtivo")
             dgJogo.classList.add("dgDesativo")
            dgCabecalho.classList.add("dgDesativo")
            }
}
}

dgInput.addEventListener("keydown", function(event){
    if(event.key=="Enter"){
        if (dgInput.value !== ""){
            if(dgInput.value.length>4){
            dgVerificar();
            dgInput.value=""
            dgContador.textContent=dgContadorId
            }
        }
    }
})
dgBtnEnviar.addEventListener("click", function(){
    if (dgInput.value !== ""){
        if(dgInput.value){
            if(dgInput.value.length>4){
            dgVerificar();
            dgInput.value=""
            dgContador.textContent=dgContadorId
            }
        }
    }
})

dgBtnResete.addEventListener("click", function(){
    dgTermo.innerHTML="";
    dgCriarTermo();
    dgSorteio();
    dgInput.value=""
    dgContadorId=0;
    dgContador.textContent=dgContadorId
})

dgBtnCloseD.addEventListener("click", function(){
    dgTermo.innerHTML="";
    dgCriarTermo();
    dgSorteio();
    dgInput.value=""
    dgContadorId=0;
    dgContador.textContent=dgContadorId
    dgOverlayD.classList.remove("dgAtivo")
    dgJogo.classList.remove("dgDesativo")
    dgCabecalho.classList.remove("dgDesativo")
})

dgBtnCloseV.addEventListener("click", function(){
    dgTermo.innerHTML="";
    dgCriarTermo();
    dgSorteio();
    dgInput.value=""
    dgContadorId=0;
    dgContador.textContent=dgContadorId
    dgOverlay.classList.remove("dgAtivo")
    dgJogo.classList.remove("dgDesativo")
    dgCabecalho.classList.remove("dgDesativo")
})








