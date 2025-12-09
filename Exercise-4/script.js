/*
Exercise #4 (sugerencia filter() e includes())
let student1Courses = ['Math', 'English', 'Programming'];
let student2Courses = ['Geography', 'Spanish', 'Programming'];
Create a program that loops over the 2 arrays; if there are any common courses print
them out to the console.
*/

let student1Courses = ['Math', 'English', 'Programming']; // Arreglo 1
let student2Courses = ['Geography', 'Spanish', 'Programming']; // Arreglo 2
// filter() itera internamente por el array, similar a un bucle forEach
const coursesFilter = student1Courses.filter(course => {
  // La función de callback debe devolver true para incluir el elemento
  return student2Courses.includes(course);
});
console.log(coursesFilter); // Programing
function handleRunClick(){
    console.log("Boton Run clickeado");
    var boton = document.getElementById('run-btn');
    boton.innerText = 'Logging...';
    
    const student1Display = document.getElementById("student1");
    student1Display.textContent = student1Courses.join(' - ');

    const student2Display = document.getElementById("student2");
    student2Display.textContent = student2Courses.join(' - ');

    const commonCursesDisplay = document.getElementById("commonCurses");
    commonCursesDisplay.textContent = coursesFilter.join(' - ');

    boton.innerText = 'Run.';
};