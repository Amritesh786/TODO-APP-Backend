const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlength: 50
    },
    description: {
        type: String,
        required: true,
        maxlength: 50
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Todo", todoSchema); //Is schema se ek machine bana do jo MongoDB me data bhej sake aur machine ka naam rakho Todo
//Schema = empty form and model = bhara hua form submit karne wali machine

//Date.now() means abhi turant ka time
//Date.now jab document bane tab ka time