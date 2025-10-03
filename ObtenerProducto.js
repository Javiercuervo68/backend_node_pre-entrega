export async function obtenerProductos() {
    try {
        const response = await fetch("https://fakestoreapi.com/products", {
            method: "GET"
        });
        const data = await response.json();
        console.log("Lista de productos:\n");
        data.forEach((producto, i) => {
            console.log(`${i + 1}. ${producto.title} - $${producto.price}`);
        });
    } catch (error) {
        console.log("Error al obtener productos:", error);
    }
}