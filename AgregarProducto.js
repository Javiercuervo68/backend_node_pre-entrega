export async function agregarProducto(producto) {
    try{
        const response = await fetch("https://fakestoreapi.com/products",{
            method: "POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(producto)
        })
        const data = await response.json()
            console.log("Producto agregado de manera exitosa", data)
    }catch(error){
        console.log(error)
    }
}
