import { postSchema, updatePostSchma } from "../schemas/postSchema.js";
import express from 'express';
import { authMiddleware } from "../middleware/authentication.js";
import { deletePost, getAllPosts, getASinglePost, makePost, updatePost } from "../Controllers/post.controller.js";
import { validateSchema } from "../middleware/validateSchema.js";


export const router = express.Router();


router.post('/posts', authMiddleware, validateSchema(postSchema), makePost);
router.get('/posts',getAllPosts);
router.get('/posts/:id',getASinglePost);
router.patch('/posts/:id',authMiddleware,validateSchema(updatePostSchma),updatePost);
router.delete('/posts/:id',authMiddleware,deletePost);



