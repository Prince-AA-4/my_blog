import { sequelize } from "../../Config/dbConnect.js";
import { DataTypes } from "sequelize";
import { newUser } from "./userModel.js";


export const newPost = sequelize.define("Post",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false
    },
    body:{
        type:DataTypes.TEXT,
        allowNull:false
    },
    userId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        references:{
            model:newUser,
            key:"id"
        }
    }
});


export const createPost = async()=>{
    try {
        await newPost.sync()
        console.log("Post table successfully created")
    } catch (error) {
        console.error('Unable to create table') 
    }   
}


