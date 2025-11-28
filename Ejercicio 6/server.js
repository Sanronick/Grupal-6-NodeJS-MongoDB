import express from 'express'
import RouterPalabras from './router/palabras.js'


class Server {
    #port = null
    #routerPalabras = null

    constructor(port) {
        this.#port = port
        this.#routerPalabras = new RouterPalabras()
    }

    start() {
        const app = express()
        app.use(express.json())

        app.use(express.static('public')) 

        app.use('/api/palabras', this.#routerPalabras.config())

        const PORT = this.#port
        const server = app.listen(PORT, () => console.log(`Servidor http express escuchando en http://localhost:${PORT}`))
        server.on('error', error => console.log(`Error en servidor http: ${error.message}`))

    }
}

export default Server





