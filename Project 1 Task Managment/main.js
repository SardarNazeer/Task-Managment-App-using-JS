
// select the 3 col using id 

const todo = document.querySelector("#to-do");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");


// selecting task 

const tasks = document.querySelectorAll(".task");

// track the draging element 

let dragElement = null;

// dragging task 

tasks.forEach(task=>{
    task.addEventListener("drag",(e)=>{
        dragElement = task;
    })
})

// function for dragging and leave the task to add & remove class

function addDragEvent(coloum){

    // for adding class on col 
    coloum.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        coloum.classList.add("hover-over")
    });

    // for removing class on col 
    coloum.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        coloum.classList.remove("hover-over")
    });

    // allowing draging task on one another col
    
    coloum.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })

    // dropping the element 

    coloum.addEventListener("drop",(e)=>{
        e.preventDefault();

        coloum.appendChild(dragElement);
        coloum.classList.remove("hover-over");
    })

};

addDragEvent(todo);
addDragEvent(progress);
addDragEvent(done);

// Modal related logic 

// select add new task button 
const toggleModalBtn = document.querySelector("#toggleModal");
// selecting modal 
const modal = document.querySelector(".modal");
// selecting modal and bg in one var 
const modalBg = document.querySelector(".modal .bg");
// selecting add new task button
const addNewTask = document.querySelector("#addNewTask");


//  adding or removing active class on modal 

toggleModalBtn.addEventListener("click",()=>{
    modal.classList.toggle("active");
});

// remove the active by clicking anywehere on the screen 

modalBg.addEventListener("click", ()=>{
    modal.classList.remove("active");
})

// click on the add new task button 

addNewTask.addEventListener("click",()=>{
    const taskTitle = document.querySelector("input").value;
    const taskDes = document.querySelector("textarea").value;

    let div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable","true")

    div.innerHTML = `
    <h2>${taskTitle}</h2>
    <p>${taskDes}</p>
    <button>Delete</button>

    `

    div.addEventListener("drag",(e)=>{
        dragElement = div;
    })

    todo.appendChild(div);

    modal.classList.remove("active");
})