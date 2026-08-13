const body=document.querySelector("body")
const frases = [
  "Acredite em você e no seu potencial.",
  "Cada dia é uma nova oportunidade para recomeçar.",
  "Não desista só porque está difícil.",
  "Pequenos passos também levam a grandes conquistas.",
  "Você é capaz de mais do que imagina.",
  "O esforço de hoje constrói o resultado de amanhã.",
  "Confie no processo.",
  "Transforme seus obstáculos em oportunidades.",
  "Seu único limite é aquilo que você decide não tentar.",
  "Continue, mesmo quando ninguém estiver vendo.",
  "Grandes conquistas começam com pequenas decisões.",
  "Você não precisa ser perfeito, só precisa continuar.",
  "Faça acontecer, um passo de cada vez.",
  "Dias difíceis também passam.",
  "Tenha coragem para começar e persistência para continuar.",
  "O seu futuro começa com o que você faz hoje.",
  "Não compare seu capítulo 1 com o capítulo 20 de outra pessoa.",
  "Você já superou dias que achou que não conseguiria.",
  "Persistência transforma sonhos em realidade.",
  "Vai dar certo — e, se não der, você aprende e tenta de novo.",
  "SIIIIX SEVEEEEEN aura suprema ",
];

const frase=document.querySelector(".frase")
const btnFrase=document.querySelector(".btnFrase")

function mostrarFrase(){
    let indice =Math.floor(Math.random()*frases.length);
    if (indice ===20){
        btnFrase.classList.remove
        btnFrase.classList.add("btnFrase-is-active")
        frase.textContent=frases[indice]
    }
    else{
    frase.textContent=frases[indice]}
}

btnFrase.addEventListener("click", function(){
    mostrarFrase();
    
});
