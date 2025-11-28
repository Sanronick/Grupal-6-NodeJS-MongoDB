import config from "../config.js"
import ModelFactory from "../model/DAO/palabrasFactory.js"
import { validacion } from "./validaciones/palabras.js"


class Servicio {
    #model = null

    constructor() {
        this.#model = ModelFactory.get(config.MODO_PERSISTENCIA)
    }

    obtenerPalabras = async id => {
        if(id) {
            const palabra = await this.#model.obtenerPalabras(id)
            return palabra
        }
        else {
            const palabras = await this.#model.obtenerPalabras()
            return palabras
        }
    }
    
    guardarPalabras = async palabra => {
        const data = { palabra }
        const respuesta = validacion( data )
        if(respuesta.result) {
            const palabraGuardada = await this.#model.guardarPalabras({palabra})
            return palabraGuardada
        }
        else {
            throw new Error(respuesta.error.details[0].message)
        }
    }
   
}


export default Servicio

