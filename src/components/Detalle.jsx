import "./detalle.css";
const Detalle = ({producto}) => {
  return (
   <article className="card">
    <h2 className="card__title">{producto.TITULO}</h2>

    <div className="card__body">
      
      <figure className="card__media">
       
        <img src={producto.FOTO} 
             alt={producto.TITULO} />
      </figure>

    
      <div className="card__content">
        <div className="subtitulo">Descripción</div>
        <p className="descripcion">{producto.DESCRIPCION}</p>

        <div className="divider" role="separator" aria-hidden="true"></div>

        <div className="precio-row">
          <span className="etiqueta">Precio</span>
          <span className="monto">$ {producto.PRECIO}</span>
        </div>

        <div className="divider" role="separator" aria-hidden="true"></div>
      </div>
    </div>
  </article>
  )
}

export default Detalle;