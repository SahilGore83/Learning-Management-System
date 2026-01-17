const User = require('../models/Usser');
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

// Register User

exports.register = async (req,res) => {
    try{
        const {name, email, password, role}= req.body;

        const userExist = await User.findOne({email});
        if(userExist){
            return res.status(400).json({message: "User already Exist"});
        }

        // Hash Password

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt)

        //create user
        const isApproved = role === "student" || role === "admin";
        const user = await User.create({
            name,
            email,
            password: hashPassword,
            role,
            isApproved
        });

        res.status(201).json({
            message: "User Registerd Successfully"
        });


    }
    catch(error){
        res.status(400).json({message: error.message})
    }
};


// login user

exports.login = async (req,res) => {
    try{

        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid Credentials"})
        }

        //compare password

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: "Invaild Crendentials"})
        }

        //generate Token

        const token = generateToken(user._id);

        res.status(200).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role:user.role,
                isApproved: user.isApproved
            }
        })

    }
    catch(error){
        res.status(500).json({message: error.message})
    }
}