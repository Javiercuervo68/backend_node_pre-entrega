export async function obtenerUnSoloProducto(id) {
    try {
        const response = await fetch(`https://fakestoreapi.com/${id}`,{
             method: "GET"
    })
        const data = await response.json()
        console.log("El producto es:")
        console.log(`${data.title} - $${data.price}`)
    } catch (error) {
        console.log(" Error al obtener producto:", error)
    }
}