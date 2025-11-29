import express from 'express'
import { validateSchema } from "../middleware/validateSchema.js";
import { createUser, getAllusers, loginUser, logoutUser } from '../Controllers/user.controller.js';
import { loginSchema, registerationSchema } from '../schemas/userSchema.js';


export const router = express.Router();

router.post('/create', validateSchema(registerationSchema), createUser);

router.post('/login', validateSchema(loginSchema), loginUser);

router.post('/logout', logoutUser);

router.get('/users', getAllusers);


