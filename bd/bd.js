import mongoose from 'mongoose'
import 'dotenv/config'
async function conectarBD() {
    try{
        console.log(process.env.SECRET_MONGO)
        const respuestaMongo = await mongoose.connect("mongodb+srv://eduardors:Lalo3816u@cluster0.s5hsfol.mongodb.net/?retryWrites=true&w=majority&appName=backend1")
        //mongoose.connect("mongodb://Localhost:27017/backend1")
        console.log("Conectado a MongoDB Atlas")
    }
    catch(err){
        console.log("Error de conexion a la BD" + err)
    }
}
export default conectarBD