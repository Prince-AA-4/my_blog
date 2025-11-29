import Joi from "joi";


export const postSchema = Joi.object({
    title: Joi.string().max(100).required(),
    body: Joi.string().max(255).required()
});

export const updatePostSchma = Joi.object({
    title:Joi.string().max(50).optional(),
    body:Joi.string().max(255).optional()
})