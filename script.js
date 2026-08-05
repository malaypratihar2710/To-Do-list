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

                /*CREATING ELEMENT */

    const taskContainer = document.createElement("div");

    const task = document.createElement("li");

    const deleteButton = document.createElement("button");

    const checkbtn=document.createElement("button")
     



/*GIVING CLASS TO AN ELEMENT */

    taskContainer.classList.add("single-task");

    task.classList.add("task");

    deleteButton.classList.add("task-btn");


    checkbtn.classList.add("uncheckbtn")

/** text content */

    task.textContent = taskText;

    deleteButton.textContent = "Delete";
    checkbtn.textContent="Pending"


    /*POSITIONING OF AN ELEMENT */

taskContainer.append(checkbtn);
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

/* CHECKBOX BOTTON*/



checkbtn.addEventListener("click",()=>{
    checkbtn.classList.toggle("uncheckbtn");
   checkbtn.classList.toggle("checkbtn");
   task.classList.toggle("notask");

if(checkbtn.classList.contains("checkbtn")){
    checkbtn.textContent="Done"
}
else{
    checkbtn.textContent="Pending"
}


})




}




