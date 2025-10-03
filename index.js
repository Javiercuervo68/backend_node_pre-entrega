import { obtenerProductos } from "./ObtenerProducto.js"
import { obtenerUnSoloProducto } from "./ObtenerUnSoloProducto.js"
import {agregarProducto} from "./AgregarProducto.js"
import { eliminarProducto } from "./EliminarProducto.js"

const argumentos = process.argv.slice(2)
console.log(argumentos)

if (argumentos[0] == "GET" && argumentos[1] === "products"){
     obtenerProductos()
    }else if(argumentos[0] == "GET" && argumentos[1].includes("products/")){
        obtenerUnSoloProducto(argumentos[1])

        }else if(argumentos[0] == "POST" && argumentos[1] == "products" && argumentos.length == 5){
            const producto = { 
                title: argumentos[2],
                price: argumentos[3],
                category: argumentos[4]
            }
            agregarProducto(producto)

            }else if(argumentos[0] == "DELETE" && argumentos[1].includes("products/") ){
                eliminarProducto(argumentos[1])
            }
                else{
                    console.log("comando erroneo")
                } 




//npm start GET products
//npm start GET products/8
//npm start POST products prueba 65 ttttttttt
//npm start DELETE products/8 