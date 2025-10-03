export async function eliminarProducto(id) {
    try{
        const response = await fetch(`https://fakestoreapi.com/${id}`,{
            method:"DELETE"
        })
        const data = await response.json()
            console.log("Producto eliminado con exito", data)
    }catch(error){
        console.log(error)
    }
}