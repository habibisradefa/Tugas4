
const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

const errorMessage = document.getElementById("error-message");

const allBtn = document.getElementById("all-btn");
const activeBtn = document.getElementById("active-btn");
const completedBtn = document.getElementById("completed-btn");

const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");
const progressBar = document.getElementById("progress-bar");


let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";


function saveToLocalStorage() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function showError() {
    errorMessage.classList.remove("hidden");
    todoInput.classList.add("border-red-500");
}

function hideError() {
    errorMessage.classList.add("hidden");
    todoInput.classList.remove("border-red-500");
}

todoInput.addEventListener("input", hideError);


function renderTodos() {

    todoList.innerHTML = "";

    let filteredTodos = [...todos];

    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    filteredTodos.forEach(todo => {

        const li = document.createElement("li");

        li.className =
            "bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex justify-between items-center text-white hover:scale-[1.02] transition";

        li.innerHTML = `

            <div class="flex items-center gap-4 flex-1">

                <input
                    type="checkbox"
                    ${todo.completed ? "checked" : ""}
                    onchange="toggleTodo(${todo.id})"
                    class="w-6 h-6 accent-green-500 cursor-pointer">

                <span
                    class="text-lg ${
                        todo.completed
                            ? "line-through text-gray-300"
                            : ""
                    }">

                    ${todo.text}

                </span>

            </div>

            <div class="flex gap-2">

                <button
                    onclick="editTodo(${todo.id})"
                    class="bg-yellow-500 hover:bg-yellow-600 px-3 py-2 rounded-lg">

                    ✏️

                </button>

                <button
                    onclick="deleteTodo(${todo.id})"
                    class="bg-red-500 hover:bg-red-600 px-3 py-2 rounded-lg">

                    🗑️

                </button>

            </div>
        `;

        todoList.appendChild(li);
    });

    updateStats();
    saveToLocalStorage();
}


function updateStats() {

    const total = todos.length;

    const completed =
        todos.filter(todo => todo.completed).length;

    taskCount.textContent =
        `${total} Tugas`;

    completedCount.textContent =
        `${completed} Selesai`;

    const percentage =
        total === 0
            ? 0
            : (completed / total) * 100;

    progressBar.style.width =
        `${percentage}%`;
}


function addTodo() {

    const value =
        todoInput.value.trim();

    if (value === "") {
        showError();
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: value,
        completed: false
    };

    todos.push(newTodo);

    todoInput.value = "";

    renderTodos();
}

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});


window.toggleTodo = function(id) {

    todos = todos.map(todo => {

        if (todo.id === id) {

            return {
                ...todo,
                completed: !todo.completed
            };
        }

        return todo;
    });

    renderTodos();
};


window.deleteTodo = function(id) {

    if (!confirm("Hapus tugas ini?")) {
        return;
    }

    todos =
        todos.filter(todo =>
            todo.id !== id
        );

    renderTodos();
};


window.editTodo = function(id) {

    const todo =
        todos.find(todo =>
            todo.id === id
        );

    const newText =
        prompt(
            "Edit tugas:",
            todo.text
        );

    if (
        newText === null ||
        newText.trim() === ""
    ) {
        return;
    }

    todos = todos.map(todo => {

        if (todo.id === id) {

            return {
                ...todo,
                text: newText.trim()
            };
        }

        return todo;
    });

    renderTodos();
};

function setActiveButton(button) {

    [allBtn, activeBtn, completedBtn]
        .forEach(btn => {

            btn.classList.remove(
                "bg-white",
                "text-slate-800"
            );

            btn.classList.add(
                "bg-white/20",
                "text-white"
            );
        });

    button.classList.remove(
        "bg-white/20",
        "text-white"
    );

    button.classList.add(
        "bg-white",
        "text-slate-800"
    );
}

allBtn.addEventListener("click", () => {

    currentFilter = "all";

    setActiveButton(allBtn);

    renderTodos();
});

activeBtn.addEventListener("click", () => {

    currentFilter = "active";

    setActiveButton(activeBtn);

    renderTodos();
});

completedBtn.addEventListener("click", () => {

    currentFilter = "completed";

    setActiveButton(completedBtn);

    renderTodos();
});


renderTodos();