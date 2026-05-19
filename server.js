const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const todos = new Map();
let nextId = 1;

const nowIso = () => new Date().toISOString();

const parseId = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid id.' });
    return null;
  }
  return id;
};

const validateCompleted = (value) =>
  typeof value === 'boolean' || typeof value === 'undefined';

const validateTitle = (title) =>
  typeof title === 'string' && title.trim().length > 0;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/todos', (req, res) => {
  const all = Array.from(todos.values()).sort((a, b) => a.id - b.id);
  res.json(all);
});

app.post('/todos', (req, res) => {
  const { title, completed } = req.body ?? {};
  if (!validateTitle(title)) {
    res.status(400).json({ error: 'Title is required.' });
    return;
  }
  if (!validateCompleted(completed)) {
    res.status(400).json({ error: 'Completed must be a boolean.' });
    return;
  }

  const timestamp = nowIso();
  const todo = {
    id: nextId++,
    title: title.trim(),
    completed: completed ?? false,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  todos.set(todo.id, todo);
  res.status(201).json(todo);
});

app.get('/todos/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) {
    return;
  }

  const todo = todos.get(id);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found.' });
    return;
  }
  res.json(todo);
});

app.patch('/todos/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) {
    return;
  }

  const todo = todos.get(id);
  if (!todo) {
    res.status(404).json({ error: 'Todo not found.' });
    return;
  }

  const { title, completed } = req.body ?? {};
  if (typeof title === 'undefined' && typeof completed === 'undefined') {
    res.status(400).json({ error: 'Provide title or completed to update.' });
    return;
  }
  if (typeof title !== 'undefined' && !validateTitle(title)) {
    res.status(400).json({ error: 'Title must be a non-empty string.' });
    return;
  }
  if (!validateCompleted(completed)) {
    res.status(400).json({ error: 'Completed must be a boolean.' });
    return;
  }

  if (typeof title !== 'undefined') {
    todo.title = title.trim();
  }
  if (typeof completed !== 'undefined') {
    todo.completed = completed;
  }
  todo.updatedAt = nowIso();

  res.json(todo);
});

app.delete('/todos/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) {
    return;
  }

  if (!todos.has(id)) {
    res.status(404).json({ error: 'Todo not found.' });
    return;
  }
  todos.delete(id);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

app.listen(port, () => {
  console.log(`Todo API listening on port ${port}`);
});
