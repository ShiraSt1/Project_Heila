const express = require("express");
const auth = require("../middleware/verifyJWT");
const taskController = require("../controllers/taskController");

const router = express.Router();

router.get("/", auth, taskController.getTasks);
router.post("/", auth, taskController.createTask);
router.put("/:id", auth, taskController.updateTask);
router.delete("/:id", auth, taskController.deleteTask);

module.exports = router;
