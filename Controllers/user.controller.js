import { newUser } from "../Database/Models/index.js";
import { Op } from "sequelize";
import bcrypt from 'bcrypt';
import { generateToken } from "../utils/generateToken.js";


export const createUser = async (req, res)=>{
    try {

        const{fullname, userName, date_of_birth, gender, email, password}=req.body;
        const existingUser = await newUser.findOne({ where:{
            [Op.or]:[{email}, {userName}]
        }});
        // check if user exists
        if(existingUser){
            return res.status(400).json({message: "User with given email or username already exists"})
        };
        const salt =await bcrypt.genSalt(10);
        // hash password
        const hashedPassword= await bcrypt.hash(password, salt)
        // create newUser
        const user = await newUser.create({
            fullname,
            userName,
            date_of_birth,
            gender,
            email,
            password: hashedPassword,
        });
        // generate Token
        const token = generateToken(res, user.id)
        delete user.dataValues.password; 
        // remove id
        delete user.dataValues.id; 
        // succesful login
        return res.status(201).json({message: "User successfully created",token, user:user})
    } catch (error) {
        console.error('error', error)
        res.status(500).json({message: "Internal Server error!!"})
    }
}


export const getAllusers = async(req, res)=>{
    try {
        const users = await newUser.findAll();
        res.status(200).json({message: "All users", users: users})
        
    } catch (error) {
        res.status(500).json({message:'Internal Server Error!!'})
    }
}
// login User
export const loginUser = async(req, res)=>{
    try {
        const{email, password}=req.body; 
        // find user by email
        const user = await newUser.findOne({where: {email}})
        if (!user){
            return res.status(400).json({message: "Invalid email or Password"})
        }
        // check password
        const isPasswordValid =await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({message: "Invalid email or Password"})
        }
        const token = generateToken(res, user.id)

        // remove password
        delete user.dataValues.password; 
        return res.status(200).json({message:"Login successful",token, user: user});
    } catch (error) {
        res.status(500).json({message:'Internal server error'})
    }
    
}

export const logoutUser = async (req, res) => {
  try {
    // Clear the JWT cookie
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ message: "User successfully logged out" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Internal Server Error!!" });
  }
};
