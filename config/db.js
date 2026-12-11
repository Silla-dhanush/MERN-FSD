const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const connectDb = async () => {

    try{
        await mongoose.connect('process.env.MONGO_URI')
        console.log("Database connected sucessfully")
    }catch(err){
        console.log("Database not connected succesfully" + err.message)
    }
}

module.exports = connectDb