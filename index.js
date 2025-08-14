const addBtn = document.getElementById('addTodoBtn');
const input = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const completedTask = document.getElementById('completed-task');
const confirmDelete = document.getElementById('custom-modal');
const cancelDelete = document.getElementById('cancel-delete');
const deleteTodo = document.getElementById('confirm-delete');
let todos = []

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}
window.addEventListener('DOMContentLoaded', () => {
    const stored = localStorage.getItem('todos');
    if (stored) {
        todos = JSON.parse(stored);
        appendTodos();
        noTodo();
    }
});
addBtn.addEventListener('click', () => {
    const newTodo = input.value.trim();
    if (!newTodo) return;
    todos.push({ text: newTodo, pending: true })
    saveTodos()
    appendTodos()
    noTodo()
    input.value = '';
            setTimeout(() => {
                todos[todos.length - 1].pending = false;
                saveTodos()
                appendTodos()
                noTodo()
        },1000)
})
function appendTodos() {
    todoList.innerHTML = ''
    completedTask.innerHTML = ''
    const completedTodos = todos.filter(todo => todo.checked);
    if (completedTodos.length > 0) {
        const header = document.createElement('p')
        header.textContent = 'Completed-task'
        header.classList.add('text-center','py-2','text-lg','font-semibold','text-[#515177]')
        completedTask.appendChild(header)
    }
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li')
        li.classList.add('flex','items-center','justify-between','border','rounded-lg','mx-5','mb-7','py-3','px-2', todo.checked?'bg-[#e5e2e5]':'bg-[#ffffff]')
        const deleteIcon = document.createElement('img')
        deleteIcon.src = 'icons/icons8-close.svg';
        deleteIcon.classList.add('w-4','h-4')
    let checkbox = document.createElement('input');
        checkbox.type = 'checkbox'
        checkbox.checked = todo.checked

        const todoText = document.createElement('span');
        todoText.classList.add('text-[#515177]')
        const group = document.createElement('div')
        group.classList.add('flex','items-center','gap-2')
        todoText.textContent = todo.pending ? 'Pending...' : todo.text;
         if (todo.checked) {
            todoText.classList.add('line-through');
        }
        group.appendChild(checkbox);
        group.appendChild(todoText);
        li.appendChild(group)
        li.appendChild(deleteIcon);
        if (todo.checked) {
             completedTask.appendChild(li);
        } else {
            todoList.appendChild(li);
        }
       
        checkbox.addEventListener('click', () => {
            todos[index].checked = checkbox.checked;
            todoText.classList.toggle('line-through', checkbox.checked)
            saveTodos() 
            appendTodos()
        })
        deleteIcon.addEventListener('click', () => {
            confirmDelete.classList.remove('hidden')
            confirmDelete.classList.add('flex');
            
            cancelDelete.onclick = () => {
                confirmDelete.classList.remove('flex')
                confirmDelete.classList.add('hidden'); 
            },
                deleteTodo.onclick = () => {
                confirmDelete.classList.remove('flex')
                confirmDelete.classList.add('hidden'); 
                todos.splice(index, 1)
                saveTodos()
            appendTodos()
               noTodo() 
        }
                
            
        })
      
    })
}
function noTodo() {
    const noTodos = document.createElement('p');
    noTodos.id = 'no-todo'
    noTodos.classList.add('text-[#515177]','text-center','font-semibold','text-lg')
    const existingText = document.getElementById('no-todo')
    if(existingText) existingText.remove()
    if (todos.length === 0) {
        noTodos.textContent = "You Have No Available Todo";
        document.body.appendChild(noTodos);
    }
}

