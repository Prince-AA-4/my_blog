import { newUser } from "./userModel.js";
import { newPost } from "./postModel.js";


// association

newUser.hasMany(newPost,{
    foreignKey: 'userId',
    as: 'posts',
    onDelete: 'CASCADE'
});

newPost.belongsTo(newUser,{
    foreignKey: 'userId',
    as: 'author',
    onDelete: 'CASCADE'
});


export {
    newUser,
    newPost
}