const itemName = document.getElementById("itemName");
const deadline = document.getElementById("deadline");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");

const todayList = document.getElementById("todayList");
const futureList = document.getElementById("futureList");
const completedList = document.getElementById("completedList");

let todoList = JSON.parse(localStorage.getItem("todoList")) || [];

function saveTodos() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

function renderTodos() {
  todayList.innerHTML = "";
  futureList.innerHTML = "";
  completedList.innerHTML = "";

  const today = new Date().toISOString().split("T")[0];

  todoList.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";
    li.innerHTML = `
      <span>
        ${todo.name} - ${todo.date} - 
        <span class="priority-${todo.priority}">${todo.priority}</span>
      </span>
      <span>
        <button class="action-btn complete">${todo.completed ? "Undo" : "✔"}</button>
        <button class="action-btn delete">✖</button>
      </span>
    `;

    li.querySelector(".complete").addEventListener("click", () => {
      todoList[index].completed = !todoList[index].completed;
      saveTodos();
      renderTodos();
    });

    li.querySelector(".delete").addEventListener("click", () => {
      todoList.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    if (todo.completed) {
      completedList.appendChild(li);
    } else if (todo.date === today) {
      todayList.appendChild(li);
    } else if (todo.date > today) {
      futureList.appendChild(li);
    }
  });
}

addBtn.addEventListener("click", () => {
  const name = itemName.value.trim();
  const date = deadline.value;
  const pri = priority.value;

  if (!name || !date || !pri) {
    alert("Please fill all fields");
    return;
  }

  const newTodo = {
    name,
    date,
    priority: pri,
    completed: false
  };

  todoList.push(newTodo);
  saveTodos();
  renderTodos();

  itemName.value = "";
  deadline.value = "";
  priority.value = "";
});

renderTodos();
