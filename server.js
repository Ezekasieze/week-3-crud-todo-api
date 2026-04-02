const express = require("express");
const app = express();

app.use(express.json());

let todos = [];
let id = 1;

//////////////////////////////////////////////////
// CREATE (POST with validation)
//////////////////////////////////////////////////
app.post("/todos", (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({
      message: "Task field is required"
    });
  }

  const newTodo = {
    id: id++,
    task,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

//////////////////////////////////////////////////
// READ ALL
//////////////////////////////////////////////////
app.get("/todos", (req, res) => {
  res.json(todos);
});

//////////////////////////////////////////////////
// BONUS: ACTIVE TODOS (put BEFORE :id route)
//////////////////////////////////////////////////
app.get("/todos/active", (req, res) => {
  const activeTodos = todos.filter(t => !t.completed);
  res.json(activeTodos);
});

//////////////////////////////////////////////////
// READ SINGLE
//////////////////////////////////////////////////
app.get("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);

  if (!todo) {
    return res.status(404).json({ message: "Not found" });
  }

  res.json(todo);
});

//////////////////////////////////////////////////
// UPDATE
//////////////////////////////////////////////////
app.put("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);

  if (!todo) {
    return res.status(404).json({ message: "Not found" });
  }

  const { task, completed } = req.body;

  if (task !== undefined) todo.task = task;
  if (completed !== undefined) todo.completed = completed;

  res.json(todo);
});

//////////////////////////////////////////////////
// DELETE
//////////////////////////////////////////////////
app.delete("/todos/:id", (req, res) => {
  const index = todos.findIndex(t => t.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Not found" });
  }

  todos.splice(index, 1);
  res.json({ message: "Deleted successfully" });
});

//////////////////////////////////////////////////
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});