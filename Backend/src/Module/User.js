const mongoose = require("mongoose");

const signupSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
})

const SignUpModel = mongoose.model("User",signupSchema);
module.exports= SignUpModel;