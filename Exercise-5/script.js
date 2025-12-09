/*
Exercise #5
For each of the exercises below, assume you are starting with the 
following people array.
let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
1. Write a command that prints out all of the people in the list.
2. Write the command to remove "Dani" from the array.
3. Write the command to remove "Juan" from the array.
4. Write the command to move "Luis" to the front of the array.
5. Write the command to add your name to the end of the array.
6. Using a loop, iterate through this array and after console.log "Maria", exit from
the loop.
7. Write the command that gives the indexOf where "Maria" is located.
At the end of the exercise, there should be 4 people in the array.
*/

function handleRunClick() {
    console.log("Boton Run clickeado");
    var boton = document.getElementById('run-btn');
    boton.innerText = 'Logging...';
    let people = ["Maria", "Dani", "Luis", "Juan", "Camila"];
    // 1.- prints out all of the people in the list
    console.log(people.join(" "));
        // Display interfaz
        const peopleInitial = document.getElementById("array0");
        peopleInitial.textContent = people.join(' - ');
/*
    console.log(`Accediendo al primer elemento:  ${people[0]}`); // "Maria"
        // Display interfaz
        const people1 = document.getElementById("array1");
        people1.textContent = (people[0]);
*/
    // 2.- remove "Dani" from the array.
    // === Forma 1 ===
    //people.splice(1,1);  console.log(people.join(" "));
    // === Forma 2 ===
    people = people.filter(people => people !== 'Dani');
    console.log(people.join(" ")); // Resultado: ["Maria", "Luis", "Juan", "Camila"]
        // Display interfaz
        const people2 = document.getElementById("array2");
        people2.textContent = people.join(' - ');

    // 3.- remove "Juan" from the array.
    people = people.filter(people => people !== 'Juan');
    console.log(people.join(" ")); // ["Maria", "Luis", "Camila"]
        // Display interfaz
        const people3 = document.getElementById("array3");
        people3.textContent = people.join(' - ');

    // 4.- move "Luis" to the front of the array.
    people = people.filter(people => people !== 'Luis');
    people.unshift('Luis'); //["Luis", "Maria", "Camila"]
    console.log(people.join(" "));
        // Display interfaz
        const people4 = document.getElementById("array4");
        people4.textContent = people.join(' - ');

    // 5.- add your name to the end of the array.
    people.push("Eli");
    console.log(people.join(" "));
        // Display interfaz
        const people5 = document.getElementById("array5");
        people5.textContent = people.join(' - ');

    // 6.-  Using a loop, iterate through this array and after console.log "Maria", exit from the loop.
    // 7.- gives the indexOf where "Maria" is located. 
    let index = 0;
    for (const name of people) {
        // 'name' es el valor real del elemento (e.g., "Maria", "Dani", etc.)
        if (name === "Maria") {
            console.log(`¡Se encontró a Maria en el índice ${index}!`);
            // Display interfaz
            const people6 = document.getElementById("array6");
            people6.textContent = `¡Se encontró a Maria en el índice ${index}!`;
            break;
        }
        index++;
    };
    console.log(people.join(" "));
        // Display interfaz
        const people7 = document.getElementById("array7");
        people7.textContent = people.join(' - ');

    boton.innerText = 'Run.';
};

