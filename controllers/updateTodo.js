// import the model
const Todo = require("../models/Todo");

// define route handler
exports.updateTodo = async (req, res) => {
    try {
        // extract id from params (2nd way)
        const { id } = req.params; //postman m url jo bhejoge uske last m id add krdena body m nhi body m keval title aur description

        // extract updated fields from body
        const { title, description } = req.body;

        // find todo by id and update
        const todo = await Todo.findByIdAndUpdate(
            { _id: id }, //is id ke basis pe title aur description change krenge
            { title, description, updatedAt: Date.now() },
            { new: true } // updated document return karega
        );

        // if todo not found
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found",
            });
        }

        // success response
        res.status(200).json({
            success: true,
            data: todo,
            message: "Updated Successfully",
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            error: err.message,
            message: "Server Error",
        });
    }
};

//express ka default status 200(ok) hota h 