import Joi from "joi";

export const validacion = palabra => {
    const palabraSchema = Joi.object({
        palabra: Joi.string().regex(/[a-zA-Z]/).required()
    })

    const { error } = palabraSchema.validate(palabra)
    if (error) {
        return { result: false, error}
    }
    return { result: true}
}