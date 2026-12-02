let grupo1 = 0;
let grupo2 = 0;
let grupo3 = 0;
let grupo4 = 0;

function jogar (){

    const PESSOASPORGRUPO = 10;

let num = Math.floor(Math.random() * 4) + 1;
    
    if (
           grupo1 === PESSOASPORGRUPO ||
        grupo2 === PESSOASPORGRUPO ||
        grupo3 === PESSOASPORGRUPO ||
        grupo4 === PESSOASPORGRUPO
    ) {

    
    if (num === 1){
        grupo1 ++
    }
     if (num === 2){
        grupo2 ++
    }
     if (num === 3){
        grupo3 ++
    }
     if (num === 4){
        grupo4 ++
    }
  document.getElementById("grupo1").innerText = grupo1 + " / 10";
    document.getElementById("grupo2").innerText = grupo2 + " / 10";
    document.getElementById("grupo3").innerText = grupo3 + " / 10";
    document.getElementById("grupo4").innerText = grupo4 + " / 10";

    if (grupo1 === 10) anunciarVencedor(1);
    if (grupo2 === 10) anunciarVencedor(2);
    if (grupo3 === 10) anunciarVencedor(3);
    if (grupo4 === 10) anunciarVencedor(4);
}

function anunciarVencedor(grupo) {

    document.getElementById("resultado").innerText =
        " GRUPO " + grupo + " VENCEU!";

}}