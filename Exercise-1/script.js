/*
Exercise #1 (sugerencia: join())
Copy the code below into your workspace:
let arr = ["This", "is", "a", "sentence."];
function printOutString() {
// your code here
}
printOutString();
Complete the function to print out the string: This is a sentence.
*/
let arr = ["This", "is", "a", "sentence."];
function printOutString() {
    //console.log(arr);
// your code here
    let array = arr.join(' ');
    console.log(array);
}
printOutString();

function handleRunClick(){
    console.log("Boton Run clickeado");
    var boton = document.getElementById('run-btn');
    boton.innerText = 'Logging...';
    let array = arr.join(' ');
    const currentDisplay = document.getElementById("display");
    currentDisplay.textContent=array;
    boton.innerText = 'Run.';
}

