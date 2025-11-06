import {Router} from "express" //desestructuracion de {Routes}
import {nuevoContacto, mostrarContactos, buscarContactoPorID} from "../bd/contactosBD.js"

const router = Router()

var artistas = ["Van Gog", "Bethoven", "Mozart", "Chopin", "Vivaldi"]
router.get("/", (req, res)=>{
    res.render("home", {artistas})
})


router.get("/info/:c/:texto", (req, res)=>{
    var c = req.params.c
    var texto = req.params.texto
    console.log(c)
    res.render("info",{c, texto})
})
router.get("/contactanos", (req, res)=>{
    res.render("contactanos")
})
//ruta de contacto
router.post("/contactanos", async (req, res)=>{
    var nombre = req.body.nombre
    var edad = req.body.edad
    console.log("Nombre: " + nombre + " Edad: " + edad)
    const respuestaMongo = await nuevoContacto(req.body)
    console.log(respuestaMongo)
    res.render("recibirDatos", {nombre,edad})
})

router.get("/mostrarContactos", async(req, res)=>{
    const contactosBD = await mostrarContactos()
    res.render("mostrarContactos", {contactosBD})
})

router.get("/editarContacto/:id", async (req, res)=>{
    const id =  req.params.id
    const contactoBD = await buscarContactoPorID(id)
    res.render("editarContacto", {contactoBD})
})

export default router