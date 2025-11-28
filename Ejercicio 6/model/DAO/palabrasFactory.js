import PalabrasFile from '../palabrasFile.js'
import PalabrasMongoDB from '../palabrasMongo.js'

class ModelFactory {
    static get(clase) {
        switch(clase) {
            case 'FILE':
                console.log("** Persistiendo en File System **")
                return new PalabrasFile()
            case 'MONGODB':
                console.log('** Persistiendo en MONGODB (local) **')
                return new PalabrasMongoDB()
            default:
                console.log("** Persistiendo en File System **")
                return new PalabrasFile()
                
        }
    }
}

export default ModelFactory