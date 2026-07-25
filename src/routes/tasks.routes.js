const express = require("express");
const router = express.Router();

const taskController = require("../controller/task.controller");

const {
    validateTask
} = require("../middleware/validation.middleware");



router.get("/", taskController.getAllTasks);

router.get("/:id", taskController.getTaskById);

router.post("/",validateTask, taskController.createTask);

router.put("/:id", taskController.updateTask);

router.delete("/:id", taskController.deleteTask);

module.exports = router;