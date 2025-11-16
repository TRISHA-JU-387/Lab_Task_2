const express = require('express');
const taskRouter = require('./routes/tasks');

const app = express();    

// Middleware to parse JSON
app.use(express.json());

// In-memory storage
const tasks = [
  { id: 1, title: 'Sample Task1', completed: false },
   { id: 2, title: 'Sample Task2', completed: true },
    { id: 3, title: 'Sample Task3', completed: true },
     { id: 4, title: 'Sample Task4', completed: false },
      { id: 5, title: 'Sample Task5', completed: false }
];

app.locals.tasks = tasks;

// Mount routes
app.use('/tasks', taskRouter);

// Start server with HTTP URL format
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
