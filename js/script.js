// No momento em que a página abrir, serão
// executados os comandos a seguir.
// Vamos adicionar um evento à janela do
// navegado. Que irá observar a rolagem da
// página.
document.body.style.backgroundImage="url(../img/fundo2.jpg)";
window.addEventListener("scroll",()=>{
    let pos = window.scrollY;
    console.log(pos);
    if(pos < 1161){
        document.body.style.backgroundImage="url(../img/fundo2.jpg)";
    }
    else if(pos < 2864){
        document.body.style.backgroundImage="url(../img/lanche2.jpg)";
    }
    else if(pos < 4500){
        document.body.style.backgroundImage="url(../img/cake3.jpg)";
    }
    else if(pos < 6200){
        document.body.style.backgroundImage="url(../img/suco5.jpg)";
    }
    else{
        document.body.style.backgroundImage="url(../img/fundo2.jpg)";
    }
})