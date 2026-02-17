const { response } = require('../app');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const bycrypt = require('bcryptjs');

 async function  registerUser(req,res) {
    const {username, email, password,role="user"} = req.body;
     const isUserAlreadyExists = await userModel.findOne({
       $or:[
        {username},
        {email},
       ]
     })
     if(isUserAlreadyExists){
        return res.status(409).json({
            message: "user already exists"
        })
     }
     const hash = await bycrypt.hash(password, 10);
     const user  = await userModel.create({
        username,
        email,
        password: hash,
        role
     })
     const token = jwt.sign({
        id:user._id,
        role:user.role,
       
     }, process.env.JWT_SECRET)

     res.cookie("token", token)

     res.status(201).json({
        message:"user registered successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
     })
}


async function loginUser (req,res){
   const {username, email, password} = req.body;
}


module.exports = {
    registerUser
}