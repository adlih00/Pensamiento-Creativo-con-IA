/*
Exercise #3 (sugerencia reduce())
Write a program to compute the sum and product (multiplication) of an array of
numbers. Print out the sum and the product.
Example: Given an array [1, 2, 3, 4] The sum is 10. The product is 24.
*/
const array1 = [2, 3, 4, 5];
//  1 + 2 + 3 + 4 +5
//const initialValue = 0;
const sum = array1.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
 // initialValue,
);
//  2 * 3 * 4 * 5
const producto = array1.reduce((acumulador, valorActual) => {
  return acumulador * valorActual;
}, 1); // El '1' es el valor inicial del acumulador
console.log(sum)
console.log(producto); // 120

function handleRunClick(){
    console.log("Boton Run clickeado");
    var boton = document.getElementById('run-btn');
    boton.innerText = 'Logging...';
    
    const currentDisplay = document.getElementById("display");
    currentDisplay.textContent=array1;

    const currentDisplaySum = document.getElementById("displaySum");
    currentDisplaySum.textContent=sum;

    const currentDisplayProduct = document.getElementById("displayProduct");
    currentDisplayProduct.textContent=producto;

    boton.innerText = 'Run.';
}


