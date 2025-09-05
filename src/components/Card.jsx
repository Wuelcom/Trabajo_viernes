import './card.css';


 const Card = () => {
  return (
    <article className="card" aria-label="Hamburguesa Doble Queso">
    <h2 className="card__title">Hamburguesa Doble Queso</h2>

    <div className="card__body">
       <figure className="card__media">
         <img src="./foto_hamburguesa.JPG" 
             alt="Hamburguesa doble queso con pan artesanal" />
      </figure>

      <div className="card__content">
        <div className="subtitulo">Descripción</div>
        <p className="descripcion">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          potenti. Integer feugiat, nibh sed facilisis vehicula, lacus arcu
          convallis massa, vitae bibendum justo metus ut magna. Aenean sit amet
          mauris a lorem fermentum tincidunt. Cras vel sapien at arcu interdum
          placerat.
        </p>

        <div className="divider" role="separator" aria-hidden="true"></div>

        <div className="precio-row">
          <span className="etiqueta">Precio</span>
          <span className="monto">$ 20.000</span>
        </div>

        <div className="divider" role="separator" aria-hidden="true"></div>
      </div>
    </div>
  </article>
  )
}

export default Card;