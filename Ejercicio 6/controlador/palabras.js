import Servicio from '../servicio/palabras.js'

class Controlador {
    #servicio = null

    constructor() {
        this.#servicio = new Servicio()
    }
    obtenerPalabras = async (req,res) => {
        try {
            const { id } = req.params
            const palabraS = await this.#servicio.obtenerPalabras(id)
            res.json(palabraS)
        }catch(error) {
            res.status(500).json({ error: error.message})
        }
    }
    
    guardarPalabras = async (req,res) => {
        try {
            const { palabra } = req.body
            const palabraGuardada = await this.#servicio.guardarPalabras(palabra)
            res.json(palabraGuardada)

        }catch(error) {
            res.status(500).json({ error: error.message})
        }
    }


}

export default Controlador