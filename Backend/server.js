require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./src/db/db");
const authRoutes = require("./src/Routes/auth")
const cors= require("cors")
connectDB();

app.use(cors());
app.use(express.json());
app.use('/api', authRoutes);

app.listen(3000, ()=>{
    console.log("Server is running on PORT 3000")
})

module.exports=app