document.addEventListener('DOMContentLoaded', function () {

    const formulario= document.getElementById('formulario');
    const contenedor= document.querySelector("#contenedor")
     const contenedor1= document.querySelector("#contenedor1")

formulario.addEventListener('submit', function(e){

     e.preventDefault();
        const inputNum1= document.querySelector("#inputnum1").value.trim();
        const inputNum2= document.querySelector("#inputnum2").value.trim();
        const inputNum3= document.querySelector("#inputnum3").value.trim();
        console.log(inputNum1,inputNum2,inputNum3)
        
        ordenarNumeros(inputNum1,inputNum2,inputNum3);
    })

    function ordenarNumeros(a, b, c) {
  // Descendente: intercambios manuales
  let x = a
  let y = b
  let z = c;

  if (x < y) [x, y] = [y, x];
  if (y < z) [y, z] = [z, y];
  if (x < y) [x, y] = [y, x];
  
  console.log(`${x}, ${y}, ${z}.`);
  contenedor1.innerHTML=`<div><strong>${x},${y},${z}</strong><div>`
  // Ascendente: lo mismo pero al revés
  x = a; y = b; z = c;
  if (x > y) [x, y] = [y, x];
  if (y > z) [y, z] = [z, y];
  if (x > y) [x, y] = [y, x];

  

 contenedor.innerHTML=`<div><strong>${x},${y},${z}</strong><div>`

 
}

})