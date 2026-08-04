/* ===========================
   SELECT ELEMENTS
=========================== */

const input = document.querySelector("#input");

const button = document.querySelector("#btn");

const list = document.querySelector("#add-list");


/* ===========================
  ADD INPUT EVENTS
=========================== */

button.addEventListener("click", addTask);

input.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        addTask();

    }

});




/* ===========================
   FUNCTIONS
=========================== */

function addTask(){

    const taskText = input.value.trim();

    if(taskText === ""){

        console.log("Please enter a task.");

        input.focus();

        return;

    }

    createTask(taskText);

    input.value = "";

    input.focus();

}


function createTask(taskText){

    const taskContainer = document.createElement("div");

    const task = document.createElement("li");

    const deleteButton = document.createElement("button");


    taskContainer.classList.add("single-task");

    task.classList.add("task");

    deleteButton.classList.add("task-btn");


    task.textContent = taskText;

    deleteButton.textContent = "Delete";


    taskContainer.append(task);

    taskContainer.append(deleteButton);

    list.append(taskContainer);

    /* ===========================
DELETE BUTTON EVENTS
=========================== */


deleteButton.addEventListener("click",()=>{taskContainer.remove();
   return;
} );

deleteButton.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        taskContainer.remove();
        return;

    }

});





}




