const mongoose = require('mongosee')

const UserSchema = new mongoose.Schema({

    name : {type : String, required : true, trim : true},
    email : {type : String, required : true, trim : true, unique: true},
    password : {type: String, required: true, minLength : 8},
    age : {type: int, requred: true},
    role : {type: String, default: ['USER']}
})

module.exports = UserSchema