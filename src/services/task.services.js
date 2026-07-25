let tasks = [
    { id: 1, title: "Learn Node.js", completed: false },
    { id: 2, title: "Learn Express", completed: true }
];

exports.getAllTasks = () => {
    return tasks;
};

exports.getTaskById = (id) => {
    return tasks.find((e)=>e.id==Number(id))
};

exports.createTask = (temp) => {
    tasks.push({id:tasks.length+1,title:temp.title,completed:temp.completed});
    return {tasks,message:"Task created successfully"};
};

exports.updateTask = (id) => {
    const task = tasks.find(
    task => task.id === Number(id)
);

if (!task) {
    return {
        message: "Task not found"
    };
}

task.title = "Updated Task";
task.completed = true;

return {
    tasks,
    message: "Task updated successfully"
};
};

exports.deleteTask = (id) => {
    const index = tasks.findIndex(
    task => task.id === Number(id)
);

if (index === -1) {
    return {
        message: "Task not found"
    };
}

tasks.splice(index, 1);

return {
    tasks,
    message: "Task deleted successfully"
};
};