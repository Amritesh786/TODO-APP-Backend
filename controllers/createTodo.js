//Todo object banane k liye uska schema bhi pta hona chahiye aur schema models folder m h
const Todo = require('../models/Todo');

//define route handler (bcoz is controller pe aaye h to kisi route pe hit huye hoge as ye controller kisi path/route se mapped h so jis route k through pahunche h uske liye route handler likhna padega)
exports.createTodo = async (req, res) => { //Ye controller function hai iska kaam hai Client ki request lo → DB me data dalo → reply bhejo
    try {
        // extract title and description from request body
        const { title, description } = req.body;

        // create a new Todo and insert into DB
        const response = await Todo.create({ title, description }); //Todo.create() DB me save karta hai aur saved object wapas deta hai isiliye response mein hold kra h

        // send success response
        res.status(200).json({ //.json() isliye lagaya hai kyunki frontend / Postman ko data hamesha JSON format me chahiye
            success: true,
            data: response,
            message: "Entry Created Successfully"
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ //Client ko batao ki server side error hua hai
            success: false,
            data: "internal server error",
            message: err.message
        });
    }
};

//exported taaki routes vale m use kr ske

//DB interaction m main thread block ni hona chahiye isiliye we use async function aur baaki ka code execution affect na ho

//POST request
//  ↓
// routes
//  ↓
// createTodo controller
//  ↓
// req.body se data
//  ↓
// MongoDB me save
//  ↓
// success / error response


// 200 => Sab sahi               
// 400 => Client ki galti       
// 500 => Server ki galti
