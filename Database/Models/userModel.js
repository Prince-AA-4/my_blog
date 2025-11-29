import { DataTypes } from "sequelize";
import { sequelize } from "../../Config/dbConnect.js";


export const newUser = sequelize.define("User", {
    id:{
        type:DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    fullname:{
        type: DataTypes.STRING,
        allowNull: false
    },
    userName:{
        type:DataTypes.STRING,
        unique:true,
        allowNull: false
    },
    date_of_birth:{
        type: DataTypes.DATEONLY
    },
    gender:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    email:{
        type:DataTypes.STRING,
        unique: true,
        allowNull: false
    }, 
    password:{
        type:DataTypes.STRING,
        allowNull:false,
    }
});

export const initDB = async ()=>{
    try {
        await newUser.sync()
        console.log("Table succesfully created")
    } catch (error) {
        console.error('Error creating table')  
    }
}

