const express = require('express');
const taskRouter = require('./routes/tasks');

const app = express();    

// Middleware to parse JSON
app.use(express.json());

// In-memory storage
const tasks = [
  { id: 1, title: 'Sample Task', completed: false }
];

app.locals.tasks = tasks;

// Mount routes
app.use('/tasks', taskRouter);

// Start server with HTTP URL format
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
