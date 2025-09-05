import { productoData } from "./datos";

// Simula una API usando una promesa
export const getProducto = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productoData);
    }, 1000); // simula 1 segundo de espera
  });
};

export const getProductos = async () => {
  try {
    const response = await fetch("http://localhost:3001/productos");
    return response.data.datos;
  } catch (error) {
      console.error("Error al obtener los productos:", error);
      throw error;
  }
}