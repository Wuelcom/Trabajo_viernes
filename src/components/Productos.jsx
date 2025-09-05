import { useEffect, useState } from "react";
import { getProducto, getProductos } from "../services/productosService";
import Detalle from "./DetalleApi";
import Loading from "./Loading";

const Productos = () => { 
    const [productos, setProductos] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    getProductos().then((data) => {
      console.log(data)
      setProducto(data);
      setLoading(false);
    });
  }, []);
    
    
    
    return (
    <>
     
      {loading ? <Loading/> : producto && producto.map((elemento) => 
      <Detalle key={elemento.id} producto={elemento} />)}
     
    </>
  );
};

export default Productos;