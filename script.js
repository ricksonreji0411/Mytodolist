let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const filterButtons = document.querySelectorAll(".filter-btn");


function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `list-group-item d-flex justify-content-between align-items-center ${task.completed ? 'completed' : ''}`;
    
    li.innerHTML = `
      <span onclick="toggleTask(${index})" style="cursor:pointer;">${task.text}</span>
      <div>
        <button class="btn btn-sm btn-success me-2" onclick="toggleTask(${index})">
          ${task.completed ? 'Undo' : 'Done'}
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}


addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    taskInput.value = "";
    renderTasks();
  }
});

taskInput.addEventListener("keypress",(event)  =>{

  if (event.key === "Enter"){
    const text = taskInput.value.trim();
    if(text){
      tasks.push({ text, completed: false});
      taskInput.value = "";
      renderTasks();
    }
   }
  });



function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}


function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}


filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    filter = button.getAttribute("data-filter");
    renderTasks();
  });
});


renderTasks();
