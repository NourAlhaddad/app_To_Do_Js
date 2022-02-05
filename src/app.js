export function addTodo(todos, task) {
  return { task, completed: false };
}

export function removeTodo(todos, index) {
  todos.splice(index, 1);
}

export function toggleTodo(todos, index) {
  todos[index].completed = !todos[index].completed;
}
