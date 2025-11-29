import { newPost } from "../Database/Models/index.js";


export const makePost = async(req, res)=>{
    try {
        const{title, body}=req.body;
        const userId =req.user.id;
        const post = await newPost.create({
            title,
            body,
            userId
        });
        return res.status(201).json({message: "Post successfully created", post: post})
    } catch (error) {
        console.error('Error creating post:', error)
        res.status(500).json({message: 'Internal server error'})
    }

}

export const getAllPosts = async(req, res)=>{
    try {
        const posts = await newPost.findAll()
        res.status(200).json({message: "All posts", posts: posts})
 
    } catch (error) {
        console.log("Post fetching error", error)
        res.status(500).json({message:"Internal Server error!"})
    } 
}

export const getASinglePost = async(req,res)=>{
    try {
        const postId = req.params.id;
        if(!postId){
            res.status(404).json({message:"Post id is required"})
        }
        const singlePost = await newPost.findOne({where:{id: postId}})
        if(!singlePost){
            res.status(404).json({message:"Post not found"})
        }
        res.status(200).json({message: "Post retrieved sucessfully", post:singlePost})


    } catch (error) {
        console.error('Unable to fetch post', error)
        res.status(500).json({message: "Internal Server error"})
    }
};


export const updatePost = async(req, res)=>{
    try {
        const postID = req.params.id
        const{title, body} = req.body
        const post = await newPost.findByPk(postID)
        if(!postID){
           return res.status(404).json({message:"post id is required"})
        }
        if(!post){
           return res.status(404).json({message:"post not found"})
        }
        post.title = title ?? post.title,
        post.body = body ?? post.body;
        await post.save();
        return res.status(200).json({message: "Post updated sucessfully"})
           
    } catch (error) {
        console.error(error)
        res.status(500).json({message:"Internal Server Error"})
    }
};


export const deletePost = async(req, res) =>{
    try {
        const postId = req.params.id;
        if(!postId){
            res.status(400).json({message:"post id is required"})
        }
        const post = await newPost.findOne({where:{id: postId}})
        if(!post){
            res.status(404).json({message:"post not found"})
        }
        if(post.userId !== req.user.id){
            res.status(404).json({message: "You cannot delete this post"})
        }
        await post.destroy();
        res.status(200).json({message:"post deleted successfully"})
    } catch (error) {
        console.error('Unable to delete Post', error)
        res.status(500).json({message: "Internal server error"})
    }
}