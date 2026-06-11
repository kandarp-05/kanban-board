let tasksData = {};

const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
let draggedElem = null;
const columns = [todo, progress, done];
const taskColumns = document.querySelectorAll(".task-column");
function createTaskElem(title,desc,column){
      const node = document.createElement("div");
  node.classList.add("task");
  node.draggable = true;
  node.innerHTML = `<h2>${title}</h2>
    <p>${desc}</p>
    <button>Delete</button>`;
    column.appendChild(node)
    node.addEventListener("drag",(e)=>{
        draggedElem=node;
    })
    const delBtn=node.querySelector("button");
    delBtn.addEventListener("click",()=>{
        node.remove();
        updateTaskCount();
    })
    return node; 
}
function updateTaskCount(){
     columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").innerText,
        description: t.querySelector("p").innerText,
      };
    });
    localStorage.setItem("tasks", JSON.stringify(tasksData));
    count.innerText = tasks.length;
  });
}
if (localStorage.getItem("tasks")) {
   const data = JSON.parse(localStorage.getItem("tasks"));
  for (const col in data) {
    const column = document.querySelector(`#${col}`);
    data[col].forEach((task) => { 
      createTaskElem(task.title,task.description,column)
    })
  }
  updateTaskCount();
}
const tasks = document.querySelectorAll(".task");
tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    draggedElem = task;
  });
});
function addListeners(taskColumn) {
  taskColumn.addEventListener("dragenter", (e) => {
    e.preventDefault();

    taskColumn.classList.add("hover-over");
  });
  taskColumn.addEventListener("dragleave", (e) => {
    e.preventDefault();
    taskColumn.classList.remove("hover-over");
  });
  taskColumn.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  taskColumn.addEventListener("drop", (e) => {
    e.preventDefault();
    taskColumn.appendChild(draggedElem);
    taskColumn.classList.remove("hover-over");
    updateTaskCount();
  });
}
addListeners(todo);
addListeners(progress);
addListeners(done);
const toggleModal = document.querySelector("#toggle-modal");
const addTaskBtn = document.querySelector("#add-new-task");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".modal .bg");
toggleModal.addEventListener("click", () => {
  modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
  modal.classList.remove("active");
});

addTaskBtn.addEventListener("click", () => {
  const taskTitle = document.querySelector("#task-title-input").value;
  const taskDesc = document.querySelector("#task-desc-input").value;
   createTaskElem(taskTitle,taskDesc,todo); 
   updateTaskCount();
  modal.classList.remove("active");
  document.querySelector("#task-title-input").value="";
  document.querySelector("#task-desc-input").value="";
});
