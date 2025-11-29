import express from 'express'
import dotenv from 'dotenv'
import { sequelize } from './Config/dbConnect.js'
import { router as userRoutes} from './routes/user.route.js'
import {router as postRoutes} from './routes/post.route.js'
import { createPost } from './Database/Models/postModel.js'
import { initDB } from './Database/Models/userModel.js'
import cookieParser from 'cookie-parser'
dotenv.config()

const app = express()
const port = process.env.PORT || 5000

app.use(express.urlencoded({extended: true}))
app.use(cookieParser())

app.use('/api/users', userRoutes)
app.use('/api/users', postRoutes)
app.use('/api/post', postRoutes)



const startServer = async(req, res)=>{
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully")
        app.listen(port, ()=>{
        console.log(`server is running on https://localhost:${port}`)
});    
    } catch (error) {
        console.error('Unable to connect to database:', error)
    }
}

startServer();
initDB();
createPost();

