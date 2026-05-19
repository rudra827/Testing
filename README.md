# Todo API

Simple Node.js backend for managing todos.

## Quick start

1. Install dependencies:
   `npm install`
2. Run the server:
   `npm start`

Server starts on `http://localhost:3000` by default (set `PORT` to override).

## Endpoints

- `GET /health` → service status
- `GET /todos` → list all todos
- `POST /todos` → create a todo  
  Body: `{ "title": "Buy milk", "completed": false }`
- `GET /todos/:id` → fetch a single todo
- `PATCH /todos/:id` → update fields  
  Body: `{ "title": "Buy eggs", "completed": true }`
- `DELETE /todos/:id` → remove a todo
