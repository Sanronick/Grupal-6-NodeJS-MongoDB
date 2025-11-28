import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT
const MODO_PERSISTENCIA = process.env.MODO_PERSISTENCIA
const STRCNX = process.env.STRCNX
const BASE = process.env.BASE

export default {
    PORT,
    MODO_PERSISTENCIA,
    STRCNX,
    BASE
}