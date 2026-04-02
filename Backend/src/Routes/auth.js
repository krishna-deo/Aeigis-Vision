const express = require("express");
const router = express.Router();
const SignUpModel= require("../Module/User");

//CREATE ACCOUNT

router.post('/account-create', async(req,res)=>{
   try{
     const user= await SignUpModel.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    });
    res.status(201).json({
        message: "Account Created",
        users:user
    });
   }catch(err){
    res.status(500).json({
        error: err.message
    });
   }
});
router.get("/account-list", async(req,res)=>{
    try{
        const users= await SignUpModel.find();
    res.status(200).json({
        users: users
    });
    }catch(err){
        res.status(500).json({error: err.message});
    }
})

module.exports= router;
