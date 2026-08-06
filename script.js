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

    const checkbtn=document.createElement("button")

    const task = document.createElement("li");

    const editbtn=document.createElement("button")

    const deleteButton = document.createElement("button");

    
     



/*GIVING CLASS TO AN ELEMENT */

    taskContainer.classList.add("single-task");

    
    checkbtn.classList.add("uncheckbtn")

    task.classList.add("task");

    editbtn.classList.add("edit")

    deleteButton.classList.add("task-btn");



/** text content */
        
   checkbtn.textContent="Pending"

    task.textContent = taskText;

    editbtn.textContent="Edit";

    deleteButton.textContent = "Delete";
    


    /*POSITIONING OF AN ELEMENT */

    taskContainer.append(checkbtn);

    taskContainer.append(task);

     taskContainer.append(editbtn);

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



 checkbtn.addEventListener("click", () => {

        
        if (task.contentEditable === "true") {
            return;
        }

        checkbtn.classList.toggle("uncheckbtn");
        checkbtn.classList.toggle("checkbtn");

        task.classList.toggle("notask");

        if (checkbtn.classList.contains("checkbtn")) {
            checkbtn.textContent = "Done";
        }
        else {
            checkbtn.textContent = "Pending";
        }

    });

/* EDIT BOTTON*/

editbtn.addEventListener("click", () => {

    
    if (checkbtn.classList.contains("checkbtn")) {
        return;
    }

    
    if (task.contentEditable === "false") {

        task.contentEditable = true;
        task.focus();

        editbtn.textContent = "Save";

        editbtn.classList.remove("edit");
        editbtn.classList.add("newedit");

    }

   
    else {

        task.contentEditable = false;

        editbtn.textContent = "Edit";

        editbtn.classList.remove("newedit");
        editbtn.classList.add("edit");

    }

});





}




