const taskService = require("../services/task.services");



exports.getAllTasks = (req, res) => {
    const result = taskService.getAllTasks();
    res.json(result);
};

exports.getTaskById = (req, res) => {
    const result = taskService.getTaskById(req.params.id);
    res.json(result);
};

exports.createTask = (req, res) => {
    const result = taskService.createTask(req.body);
    res.json(result);
};

exports.updateTask = (req, res) => {
    const result = taskService.updateTask(req.params.id);
    res.json(result);
};

exports.deleteTask = (req, res) => {
    const result = taskService.deleteTask(req.params.id);
    res.json(result);
};