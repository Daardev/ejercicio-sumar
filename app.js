const numero1 = document.getElementById("input-numero1");
const numero2 = document.getElementById("input-numero2");
const selector = document.getElementById("select-operacion");
const boton = document.querySelector(".boton");

/*function operacion(){
   if(selector.value == 'sumar'){
    const resultado = parseInt(numero1.value) + parseInt(numero2.value);
    console.log(resultado);
  }else if(selector.value == 'restar'){
    const resultado = parseInt(numero1.value) - parseInt(numero2.value);
    console.log(resultado);
  }else if(selector.value == 'multiplicar'){
    const resultado = parseInt(numero1.value) * parseInt(numero2.value)
    console.log(resultado);
  }else if(selector.value == 'dividir'){
    const resultado = parseInt(numero1.value) / parseInt(numero2.value)
    console.log(resultado);
  }else{
    console.log('Haz ingresado mal los datos');
  }
}
*/

function operacion() {
  let resultado;

  switch (selector.value) {
    case "sumar":
      resultado = parseInt(numero1.value) + parseInt(numero2.value);
      console.log(resultado);
      break;
    case "restar":
      resultado = parseInt(numero1.value) - parseInt(numero2.value);
      console.log(resultado);
      break;
    case "multiplicar":
      resultado = parseInt(numero1.value) * parseInt(numero2.value);
      console.log(resultado);
      break;
    case "dividir":
      resultado = parseInt(numero1.value) / parseInt(numero2.value);
      console.log(resultado);
      break;
  }
}
