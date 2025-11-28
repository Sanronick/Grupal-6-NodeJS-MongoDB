import express from 'express'

import Controlador from '../controlador/palabras.js'

class Router {
    #controlador = null

    constructor() {
        this.#controlador = new Controlador()
    }

    config() {
        const router = express.Router()
        
        router.get('{/:id}',this.#controlador.obtenerPalabras)
        router.post('/', this.#controlador.guardarPalabras)

        return router
    }
}



export default Router