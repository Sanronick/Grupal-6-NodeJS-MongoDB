import CnxMongoDB from "./DBMongo.js"

class ModelMongoDB {
    constructor() {}

    obtenerPalabras = async () => {
        if(!CnxMongoDB.connectionOk) throw new Error('Error CNX Base de Datos')
        const palabras = await CnxMongoDB.db.collection('palabras').find({}).toArray()
        const palabraS = palabras.map( ({ palabra }) => palabra)
        const palabraLeida = palabraS.join(' ')

        return palabraLeida
        //console.log(palabras)
        //return palabras
    }

    guardarPalabras = async frase => {
        if(!CnxMongoDB.connectionOk) throw new Error('Error CNX Base de Datos')

        const timestamp = String(Date.now())
            
        const registro = await CnxMongoDB.db.collection('palabras').insertOne({palabra: frase.palabra, timestamp})
        return registro
    }


}

export default ModelMongoDB