/*
OPTIONAL: Exercise # 6
Write a function that performs the bubble algorithm.
Input [3, 6, 12, 5, 100, 1]
Output [1, 3, 5, 6, 12, 100]
*/
function bubbleSort(arr) {
  let n = arr.length;
  let swapped; // Para optimización: si no hay intercambios, ya está ordenado
  do {
    swapped = false;
    for (let i = 0; i < n - 1; i++) {
      // Compara elemento actual con el siguiente
      if (arr[i] > arr[i + 1]) {
        // Intercambio (swap) usando desestructuración
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true; // Se realizó un intercambio
      }
    }
    n--; // Optimización: el último elemento ya está en su lugar
  } while (swapped); // Repetir si hubo intercambios
  return arr;
}

function handleRunClick(){
    console.log("Boton Run clickeado");
    var boton = document.getElementById('run-btn');
    boton.innerText = 'Logging...';
    
    let miArray = [3, 6, 12, 5, 100, 1] ;
    console.log("Array original:", miArray);
    // Imprimir en pantalla arreglo original 
    const arrayInitial = document.getElementById("array0");
    arrayInitial.textContent = miArray.join(' - ');

    let arrayOrdenado = bubbleSort(miArray);
    console.log("Array ordenado:", arrayOrdenado); // Salida: [1, 3, 5, 6, 12, 100]
    // Imprimir en pantalla arreglo ordenado
    const arrayBuble = document.getElementById("arrayBuble");
    arrayBuble.textContent = arrayOrdenado.join(' - ');

    boton.innerText = 'Run.';
};
