// select the 3 col using id

let tasksData = {};

const todo = document.querySelector("#to-do");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const coloumn = [todo, progress, done];

// selecting task

const tasks = document.querySelectorAll(".task");

// track the draging element

let dragElement = null;

// creating function adding task 

function addTask(title,desc,column){
    let div = document.createElement("div");

      div.classList.add("task");
      div.setAttribute("draggable", "true");

      div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
    <button>Delete</button>

    `;

      column.appendChild(div);

         div.addEventListener("drag",(e)=>{
        dragElement = div;
      })

      return div;
}

// checking is there anything in localstorage

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));

  for (const col in data) {
    const column = document.querySelector(`#${col}`);

    data[col].forEach((task) => {

        addTask(task.title,task.desc, column);

    });

    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".right");

    count.innerText = tasks.length;

  }
}

// dragging task

tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    dragElement = task;
  });
});

// function for dragging and leave the task to add & remove class

function addDragEvent(coloum) {
  // for adding class on col
  coloum.addEventListener("dragenter", (e) => {
    e.preventDefault();
    coloum.classList.add("hover-over");
  });

  // for removing class on col
  coloum.addEventListener("dragleave", (e) => {
    e.preventDefault();
    coloum.classList.remove("hover-over");
  });

  // allowing draging task on one another col

  coloum.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  // dropping the element

  coloum.addEventListener("drop", (e) => {
    e.preventDefault();

    coloum.appendChild(dragElement);
    coloum.classList.remove("hover-over");

    // increasing the count of col task



    coloumn.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));

    count.innerText = tasks.length;
  });

  });
}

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

toggleModalBtn.addEventListener("click", () => {
  modal.classList.toggle("active");
});

// remove the active by clicking anywehere on the screen

modalBg.addEventListener("click", () => {
  modal.classList.remove("active");
});

// click on the add new task button

addNewTask.addEventListener("click", () => {
  const taskTitle = document.querySelector("#taskTitle").value;
  const taskDes = document.querySelector("#taskDesc").value;

        addTask(taskTitle,taskDes, todo);
  

  // increasing the count of col task

  coloumn.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        desc: t.querySelector("p").innerText,
      };
    });

    localStorage.setItem("tasks", JSON.stringify(tasksData));

    count.innerText = tasks.length;
  });

  div.addEventListener("drag", (e) => {
    dragElement = div;
  });

  modal.classList.remove("active");
});
