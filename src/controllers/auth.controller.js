const userModel = require('../models/user.model.js')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
const foodPartnerModel = require('../models/foodPartner.models.js')

async function registerUser(req,res){

    const {fullName,email,password} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
            message: " user already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password : hashedPassword
    })

    const token = jwt.sign({
        id: user._id
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"user register successfully",
        user: {
            id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

async function loginUser(req,res){
    const {email,password} = req.body;
    
    const user = await userModel.findOne({
        email
    });

    if(!user){
        return res.status(400).json({
            message: "Invalid email or password"
        });
    };

    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password"
        });
    };

    const token = jwt.sign({
        id: user._id   
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    
    res.status(201).json({
        message:"user login successfully",
        user: {
            id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}

async function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"user logout successfully"
    });
}


// food-partner controller

async function registerFoodPartner(req,res) { 
    let {name , email, password} = req.body;

    let isFoodPartnerAlreadyExists = await foodPartnerModel.findOne({
        email
    })

    if(isFoodPartnerAlreadyExists){
        return res.status(400).json({
            message:"food-partner is already exists"
        })
    }
    
    let hashedPassword  = await bcrypt.hash(password,10);

    let foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message: "food-partner register successfully",
        foodPartner:{
            id: foodPartner._id,
            name : foodPartner.name,
            email: foodPartner.email
        }
    })
}

async function loginFoodPartner(req,res){
    let {email,password} = req.body

    let foodPartner = await foodPartnerModel.findOne({
        email
    })

    if(!foodPartner){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }

    let hashedPassword = await bcrypt.compare(password, foodPartner.password)

    if(!hashedPassword){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }

    let token = jwt.sign({
        id: foodPartner._id
    }, process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message:"login successfully",
        foodPartner:{
            id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,   
        }
    })
}

async function logoutFoodPartner(req,res){
    res.clearCookie("token")
    res.status(200).json({
        message:"logout successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}