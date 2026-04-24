const mongoose = require("mongoose");
require("dotenv").config(); //Jo bhi environment m define kiya hoga vo saara process object k andar load ho jaayega

const dbConnect = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL); //Database ka URL agar process vale object m feed krna h to we will use dotenv library. Ab hum process object m se data fetch kr skte h
        console.log("DB Connection Successful");
    } catch (error) {
        console.error("DB Connection Failed");
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = dbConnect;