function criarTabuleiro(){
    const tabuleiro=document.querySelector(".tabuleiro");
    for(let j=1;j<=8;j++){
        for(let i=1;i<=8;i++){
        let casa = document.createElement("div");
        casa.classList.add("casa");
        tabuleiro.appendChild(casa);
        
        if((j+i)%2==0){
            casa.classList.add("preto")
            }
        }
    }
}

criarTabuleiro();