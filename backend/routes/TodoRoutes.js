const express = require("express")
const {get_todos, add_new_todo, update_todo, delete_todo} = require("../controllers/TodoController")

const router = express.Router()

router.get("/", get_todos)
router.post("/", add_new_todo)
router.patch("/:id", update_todo)
router.delete("/:id", delete_todo)

module.exports = router