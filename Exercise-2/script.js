/*
Exercise #2 (sugerencia map())
Write a function that:
● Takes in an array of numbers.
● Doubles the value of each number in the array.
● Prints out the new updated array.
Example: Given an array [1, 2, 4, 5]. The output should be [2, 4, 8, 10]
*/
const numbers = [1, 2, 3, 4, 5];
// Using a traditional function as the callback
const doubleClassic = numbers.map(function(number) {
  return number * 2;
});
// Using an ES6 arrow function for a more concise syntax
const doubleArrow = numbers.map(number => number * 2);
console.log(numbers);           // Output: [1, 2, 3, 4, 5] (original array remains unchanged)
console.log(doubleClassic); // Output: [2, 4, 6, 8, 10]
console.log(doubleArrow);   // Output: [2, 4, 6, 8, 10]

function handleRunClick(){
    console.log("Boton Run clickeado");
    var boton = document.getElementById('run-btn');
    boton.innerText = 'Logging...';
    const currentDisplay = document.getElementById("display");
    currentDisplay.textContent=numbers;
    const currentDisplayClassic = document.getElementById("displayClasic");
    currentDisplayClassic.textContent=doubleClassic;
    const currentDisplayArrow = document.getElementById("displayArrow");
    currentDisplayArrow.textContent=doubleArrow;
    boton.innerText = 'Run.';
}
