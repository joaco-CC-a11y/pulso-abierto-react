import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section aria-labelledby="notfound-titulo">
      <div className="estado-box estado-error">
        <h2 id="notfound-titulo">Página no encontrada (404)</h2>
        <p>La dirección solicitada no existe en Pulso Abierto.</p>
        <p>
          <Link className="enlace-detalle" to="/">
            Ir a la página principal de cotizaciones
          </Link>
        </p>
      </div>
    </section>
  );
}