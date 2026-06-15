// DOM
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");

const STORAGE_KEY = "todoApp.tasks";
let tasks = [];

function loadTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    tasks = savedTasks ? JSON.parse(savedTasks) : [];
    renderTasks();
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateTaskCount() {
    taskCount.textContent = tasks.length;
    completedCount.textContent = tasks.filter(task => task.completed).length;
}

function createTaskItem(task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;

    const textSpan = document.createElement("span");
    textSpan.textContent = task.text;
    if (task.completed) {
        textSpan.classList.add("completed");
    }

    const actionDiv = document.createElement("div");
    actionDiv.classList.add("action-btns");

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.textContent = task.completed ? "Batalkan" : "Selesai";
    completeBtn.classList.add("complete-btn");
    completeBtn.setAttribute("aria-label", task.completed ? "Batalkan tanda selesai" : "Tandai selesai");

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Hapus";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.setAttribute("aria-label", "Hapus tugas");

    actionDiv.appendChild(completeBtn);
    actionDiv.appendChild(deleteBtn);

    li.appendChild(textSpan);
    li.appendChild(actionDiv);

    return li;
}

function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(task => taskList.appendChild(createTaskItem(task)));
    updateTaskCount();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        alert("Masukkan tugas terlebih dahulu!");
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed: false,
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
    taskInput.focus();
}

function toggleTaskCompleted(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function clearCompletedTasks() {
    const hasCompleted = tasks.some(task => task.completed);
    if (!hasCompleted) {
        alert("Tidak ada tugas selesai untuk dihapus.");
        return;
    }

    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

taskList.addEventListener("click", event => {
    const listItem = event.target.closest("li");
    if (!listItem) return;
    const taskId = Number(listItem.dataset.id);

    if (event.target.closest(".complete-btn")) {
        toggleTaskCompleted(taskId);
    }

    if (event.target.closest(".delete-btn")) {
        deleteTask(taskId);
    }
});

addTaskBtn.addEventListener("click", addTask);
clearCompletedBtn.addEventListener("click", clearCompletedTasks);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

loadTasks();
