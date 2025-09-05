import "./detalle.css";
const DetalleApi = ({producto}) => {
  return (
   <article className="card">
    <h2 className="card__title">{producto.nombre_producto}</h2>

    <div className="card__body">
      
      <figure className="card__media">
       
        <img src={`http://localhost:3001${producto.foto_producto}`} />
      </figure>

    
      <div className="card__content">
        <div className="subtitulo">Descripción</div>
        <p className="descripcion">{producto.descripcion_producto}</p>

        <div className="divider" role="separator" aria-hidden="true"></div>

        <div className="precio-row">
          <span className="etiqueta">Precio</span>
          <span className="monto">$ {producto.precio_producto}</span>
        </div>

        <div className="divider" role="separator" aria-hidden="true"></div>
      </div>
    </div>
  </article>
  )
}

export default DetalleApi;