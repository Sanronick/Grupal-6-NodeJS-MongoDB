import fs from 'fs'

class ModelFile {
    #nombreArchivo = ''

    constructor() {
        this.#nombreArchivo = 'palabras.json'
    }
   
  #leerArchivo = async nombre => {
        let palabras = []
        try {
            palabras = JSON.parse(await fs.promises.readFile(nombre, 'utf-8'))

        }
        catch {}
    
        return palabras
    }
    
    #escribirArchivo = async (nombre, palabras) => {
        await fs.promises.writeFile(nombre, JSON.stringify(palabras, null, '\t'))
    }
  
    obtenerPalabras = async () => {
        const palabras = await this.#leerArchivo(this.#nombreArchivo)
        const palabraS = palabras.map( ({ palabra }) => palabra)
        const palabraLeida = palabraS.join(' ')

        return palabraLeida
    }

    obtenerPalabra = async id => {
        const palabras = await this.#leerArchivo(this.#nombreArchivo)
        const palabra = palabras.find(p => p.id == id)
        return palabra || {}
    }
    
    guardarPalabras = async palabra => {
        const palabras = await this.#leerArchivo(this.#nombreArchivo)

        palabra.id = String((parseInt(palabras[palabras.length-1]?.id) || 0) + 1)
        palabra.timestamp = String(Date.now())
        palabras.push(palabra)
        await this.#escribirArchivo(this.#nombreArchivo, palabras)
    
        return palabra
    }

}

export default ModelFile
