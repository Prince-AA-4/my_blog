import Joi from "joi";

export const registerationSchema = Joi.object({
    fullname: Joi.string().required(),
    userName: Joi.string().required(),
    date_of_birth: Joi.date().less('now').optional(),
    gender: Joi.string().valid("male", "female",).required(),
    email: Joi.string().email({ maxDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).required(),
    password: Joi.string().min(8).required()
})


export const loginSchema = Joi.object({
    email: Joi.string().email({ maxDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).required(),
    password: Joi.string().min(8).required()
});


