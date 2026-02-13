const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const moodButtons = document.getElementById('moods');
const moodResult = document.getElementById('mood-result');
const clock = document.getElementById('clock');

const STORAGE_KEY = 'neco_todos_v1';

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  const todos = loadTodos();
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.className = `todo-item${todo.done ? ' done' : ''}`;

    const label = document.createElement('span');
    label.textContent = todo.text;

    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.textContent = todo.done ? 'Vrátit' : 'Hotovo';
    toggleBtn.addEventListener('click', () => {
      const updated = loadTodos().map((item) =>
        item.id === todo.id ? { ...item, done: !item.done } : item
      );
      saveTodos(updated);
      renderTodos();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Smazat';
    deleteBtn.addEventListener('click', () => {
      const updated = loadTodos().filter((item) => item.id !== todo.id);
      saveTodos(updated);
      renderTodos();
    });

    actions.append(toggleBtn, deleteBtn);
    li.append(label, actions);
    todoList.appendChild(li);
  });

  emptyState.hidden = todos.length > 0;
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  const todos = loadTodos();
  todos.push({
    id: Date.now(),
    text,
    done: false,
  });

  saveTodos(todos);
  todoInput.value = '';
  renderTodos();
});

moodButtons.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-mood]');
  if (!button) return;
  const mood = button.dataset.mood;
  moodResult.textContent = `Dnešní nálada: ${mood}`;
});

function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString('cs-CZ');
}

setInterval(updateClock, 1000);
updateClock();
renderTodos();
