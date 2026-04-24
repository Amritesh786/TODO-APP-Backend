const express = require("express");
const router = express.Router();

// import controller
const { createTodo } = require("../controllers/createTodo");
const {getTodo, getTodoById} = require('../controllers/getTodo');
const {updateTodo} = require('../controllers/updateTodo');
const {deleteTodo} = require('../controllers/deleteTodo');

// define API routes
router.post("/createTodo", createTodo); //Path ko controller se map kra diyaa (Agar POST request aaye /createTodo path pe to createTodo controller chalao)
router.get("/getTodo", getTodo);
router.get("/getTodo/:id",getTodoById); //getTodo ke baad jo bhi ID hogi vo is id vale parameter m store ho jayegi
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);

module.exports = router; //Is router ko bahar bhej diya taaki server.js me use ho sake

//Ye file URL (path) ko controller function se connect karti hai

// ./ → current folder (jis folder me ye file padi hai)
// ../ → parent folder (ek level upar wala folder)