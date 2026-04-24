const express = require('express');
const app = express();

//load config from env file in process object
require("dotenv").config(); //.env file ke variables ko process.env me daal diya
const PORT = process.env.PORT || 4000; //ya to port number process se aayega aur agr nahi aa paaya to 4000 use krenge

//Middleware will be required to parse json request body
app.use(express.json()); //Agar request me JSON aaye, to use JS object bana ke req.body me daal do

// Import routes for TODO API
const todoRoutes = require("./routes/todos");
app.use("/api/v1", todoRoutes); //mount(add) the todo API routes (app.use("/api/v1", router) = common prefix + router ke routes) (todoRoutes ke andar jo bhi routes hain,unke aage /api/v1 prefix laga do)

// Start server
app.listen(PORT, () => {
    console.log(`Server started successfully at ${PORT}`);
});

// Connect to the database
const dbConnect = require("./config/database");
dbConnect();

// Default route
app.get("/", (req, res) => {
    res.send("<h1>This is HOMEPAGE baby</h1>");
}); 


//for nodemon -> npm run dev