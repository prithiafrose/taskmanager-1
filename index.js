const express = require('express');
const bodyParser = require('body-parser');               
const morgan = require('morgan');

const app = express();
app.use(bodyParser.json());
app.use(morgan('dev'));

let tasks = [];
let currentId = 1;

app.get('/', (req, res) => res.send('Task Manager API'));

app.post('/tasks', (req, res) => {
    const { title, description, status } = req.body;
    if (!title) return res.status(400).json({ success: false, message: 'Title required' });

    const task = { id: currentId++, title, description: description || '', status: status || 'To Do' };
    tasks.push(task);
    res.json({ success: true, message: 'Task created', task });
});

app.get('/tasks', (req, res) => {
    let filteredTasks = tasks;
    if (req.query.status) filteredTasks = tasks.filter(t => t.status === req.query.status);
    res.json(filteredTasks);
});

app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    const { title, description, status } = req.body;
    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;

    res.json({ success: true, message: 'Task updated', task });
});

app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const index = tasks.findIndex(t => t.id === taskId);
    if (index === -1) return res.status(404).json({ success: false, message: 'Task not found' });

    tasks.splice(index, 1);
    res.json({ success: true, message: 'Task deleted' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
        