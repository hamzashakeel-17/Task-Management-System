let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskmanagerContainer = document.querySelector('.taskManager');
const confirmEl =  document.querySelector('.confirm');
const confirmedEl = document.querySelector('.confirmed');
const cancelbutton = document.querySelector('.cancel');


let indexToBeDeleted = null;

document.getElementById('taskForm').addEventListener('submit' , formsubmission);


// Function to handle form submission

function formsubmission(e) {

    e.preventDefault();
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

if (taskText !== ''){

const newTask = {

text : taskText , 
completed : false 
};

tasks.push(newTask);
saveTasks();
taskInput.value = '';
renderTasks();

}

}


function saveTasks(){

    localStorage.setItem('tasks' , JSON.stringify(tasks));

}

renderTasks();

function renderTasks(){

const taskContainer = document.getElementById('taskContainer');
taskContainer.innerHTML = '';


tasks.forEach((task , index) =>{

const taskCard = document.createElement('div');
taskCard.classList.add('taskCard');

let classVal = 'pending';
let textVal = 'pending';


if(task.completed){

    classVal = 'completed';
    textVal = 'completed';
} 


taskCard.classList.add(classVal);


const taskText = document.createElement('p');
taskText.innerText = task.text;


// for task Status 

const taskStatus = document.createElement('p');
taskStatus.classList.add('status');
taskStatus.innerText = textVal;


// for TOGGLE Button


const toggleButton = document.createElement('button');
toggleButton.classList.add('green');

const btnContentEl = document.createElement('span');
btnContentEl.innerText = task.completed ? 'Mark as Pending' : 'Mark as Completed';
toggleButton.appendChild(btnContentEl); 


toggleButton.addEventListener('click' , () =>{

tasks[index].completed = !tasks[index].completed;
saveTasks();
renderTasks();



});


const deleteButton = document.createElement('button');
deleteButton.classList.add('red');

const DelbtnContentEl = document.createElement('span');
DelbtnContentEl.innerText = 'Delete';

deleteButton.appendChild(DelbtnContentEl);

deleteButton.addEventListener('click' , () =>{

indexTobeDeleted = index;
confirmEl.style.display = 'block';
taskmanagerContainer.classList.add('overlay');


});

taskCard.appendChild(taskText);
taskCard.appendChild(taskStatus);
taskCard.appendChild(toggleButton);
taskCard.appendChild(deleteButton);
taskContainer.appendChild(taskCard);

});



}



function deleteTask(index){

tasks.splice(index , 1);
saveTasks();
renderTasks();

}

confirmedEl.addEventListener("click", () => {
  confirmEl.style.display = "none";
  taskmanagerContainer.classList.remove("overlay");
  deleteTask(indexToBeDeleted);
});

cancelbutton.addEventListener("click", () => {
  confirmEl.style.display = "none";
  taskmanagerContainer.classList.remove("overlay");
});



