// Select DOM Elements
const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

// Try to load save todos from localStorage(if any)
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    // Save current todos array to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a dom node for a todo object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement('li');
    // checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        textSpan.style.textDecoration = todo.completed ? "line-through" : "";
        saveTodos();
        render(); // Re-render to update strike-through
    })
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if (todo.completed) {
        textSpan.style.textDecoration = "line-through";
    }
    //Add double-click event listener to edit todo
    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit Todo", todo.text);
        if (newText !== null && newText.trim()) {
            todo.text = newText.trim()
            textSpan.textContent = todo.text;
            saveTodos();
        }
    })

    const delbtn = document.createElement("button")
    delbtn.textContent = "Delete";
    delbtn.addEventListener("click", () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    })
    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delbtn);
    return li
}

//Render the whole todo list from todos array
function render() {
    list.innerHTML = "";
    // Recreate each item 
    todos.forEach((element, index) => {
        const node = createTodoNode(element, index)
        console.log(node, todos)
        list.appendChild(node)
    });
}

function addTodo() {
    const text = input.value.trim();
    if (!text) {
        return
    }
    todos.push({ text, completed: false });
    input.value = '';
    render()
    saveTodos()
}

addBtn.addEventListener("click", addTodo);
input.addEventListener('keydown', (e) => {
    if (e.key == 'Enter') {
        addTodo();
    }

})
render();