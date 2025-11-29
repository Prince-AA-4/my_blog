export const validateSchema = (schema)=>{
    return (req, res, next)=>{
        try {
            const {error}= schema.validate(req.body, {abortEarly: false})
            console.error(error);

            if(error){
               return res.status(400).json({error: error.details.map((err)=>err.message)}) 
            }
        next()
        } catch (error) {
        return next(error)
        }
    }
}