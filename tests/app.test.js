import { addTodo, removeTodo, toggleTodo } from '../src/app.js';

test('addTodo returns correct todo object', () => {
  const todos = [];
  const todo = addTodo(todos, 'Test Task');
  expect(todo).toEqual({ task: 'Test Task', completed: false });
});

test('removeTodo removes item', () => {
  const todos = [{ task: 'Test', completed: false }];
  removeTodo(todos, 0);
  expect(todos).toEqual([]);
});

test('toggleTodo toggles completed status', () => {
  const todos = [{ task: 'Test', completed: false }];
  toggleTodo(todos, 0);
  expect(todos[0].completed).toBe(true);
});
