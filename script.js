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

  const todayTodos = todoList.filter(t => !t.completed && t.date === today);
  const futureTodos = todoList.filter(t => !t.completed && t.date > today);
  const completedTodos = todoList.filter(t => t.completed);

  todayTodos.forEach((todo, i) => todayList.appendChild(createTodoElement(todo, i + 1)));
  futureTodos.forEach((todo, i) => futureList.appendChild(createTodoElement(todo, i + 1)));
  completedTodos.forEach((todo, i) => completedList.appendChild(createTodoElement(todo, i + 1, true)));
}

function createTodoElement(todo, number, isCompleted = false) {
  const li = document.createElement("li");
  li.className = isCompleted ? "completed" : "pending";

  const infoDiv = document.createElement("div");
  infoDiv.className = "task-info";
  infoDiv.innerHTML = `
    <span>${number}. ${todo.name}</span>
    <span>${todo.date}</span>
    <span>Priority: ${todo.priority}</span>
  `;

  const btnSpan = document.createElement("span");

  if (!isCompleted) {
    const completeBtn = document.createElement("button");
    completeBtn.className = "action-btn complete";
    completeBtn.textContent = "✔";
    completeBtn.addEventListener("click", () => {
      todo.completed = true;
      saveTodos();
      renderTodos();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "action-btn delete";
    deleteBtn.textContent = "🗑️";
    deleteBtn.addEventListener("click", () => {
      todoList = todoList.filter(t => t !== todo);
      saveTodos();
      renderTodos();
    });

    btnSpan.append(completeBtn, deleteBtn);
  } else {
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "action-btn delete";
    deleteBtn.textContent = "🗑️";
    deleteBtn.addEventListener("click", () => {
      todoList = todoList.filter(t => t !== todo);
      saveTodos();
      renderTodos();
    });
    btnSpan.append(deleteBtn);
  }

  li.append(infoDiv, btnSpan);
  return li;
}

addBtn.addEventListener("click", () => {
  const name = itemName.value.trim();
  const date = deadline.value;
  const pri = priority.value;

  if (!name || !date || !pri) {
    alert("Please fill all fields");
    return;
  }

  const newTodo = { name, date, priority: pri, completed: false };
  todoList.push(newTodo);
  saveTodos();
  renderTodos();

  itemName.value = "";
  deadline.value = "";
  priority.value = "";
});

renderTodos();
