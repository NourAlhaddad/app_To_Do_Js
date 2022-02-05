import { addTodo, removeTodo, toggleTodo } from './app.js';
import { loadTodos, saveTodos } from './storage.js';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = loadTodos();
renderTodos();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const task = input.value.trim();
  if (!task) return;
  const todo = addTodo(todos, task);
  todos.push(todo);
  saveTodos(todos);
  input.value = '';
  renderTodos();
});

function renderTodos() {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.textContent = todo.task;
    li.className = todo.completed ? 'completed' : '';
    
    li.addEventListener('click', () => {
      toggleTodo(todos, index);
      saveTodos(todos);
      renderTodos();
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = '✖';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeTodo(todos, index);
      saveTodos(todos);
      renderTodos();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}
