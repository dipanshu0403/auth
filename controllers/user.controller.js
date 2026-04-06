const User = require("../models/user.model");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

// ragister
exports.ragister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if(!name || !email || !password){
            return res.status(400).json({success: false, message: "all fields are required"})
        }
        const userExist = await userModel.findOne({email})
        if (userExist) {
            return res.status(404).json({ message: "user already exist", success: false })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });
        return res.status(201).json({
            success: true,
            message: "user created successfully",
            data: newUser
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}

// login

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }
        const userExist = await userModel.findOne({email})

        if (!userExist) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }
        const isMatch = await bcrypt.compare(password, userExist.password)
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "password not matched"
            })
        }
        const token = jwt.sign({
            _id: userExist._id, email: userExist.email
        },
            process.env.JWT_SECRET,
            { expiresIn: "1h" })

            return res.status(200).json({
                success: true,
                message: "login successfully",
                data: token
            })
    } catch(error){
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}

//user profile

exports.getProfile = async (req,res) => {
    try{
        const user = await User.findById(req.user._id).select("-password")
        if(!user){
            return res.status(404).json({
                success: false,
                message: "user not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "user details fatched successfully",
            data: user
        })
    } catch(error){
        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}