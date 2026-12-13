import { Link } from 'react-router-dom';
import { formatearNombreSimbolo, formatearUsd } from '../services/coingeckoService';
import type { CotizacionCripto } from '../types/crypto';


interface TarjetaCriptoProps {
  cotizacion: CotizacionCripto;
  esFavorita: boolean;
  onToggleFavorito: (id: CotizacionCripto['id']) => void;
}

export function TarjetaCripto({
  cotizacion,
  esFavorita,
  onToggleFavorito,
}: TarjetaCriptoProps) {
  return (
    <article className={`tarjeta-cripto ${esFavorita ? 'tarjeta-favorita' : ''}`}>
      <div className="tarjeta-encabezado">
        <div className="tarjeta-encabezado">
        <h3>{formatearNombreSimbolo(cotizacion.nombre, cotizacion.simbolo)}</h3>
      </div>
        {esFavorita && <span className="insignia-favorita">★ Favorita</span>}
      </div>

      <p className="precio-usd">{formatearUsd(cotizacion.precioUsd)}</p>

      <div className="tarjeta-acciones">
        <button
          type="button"
          className="btn-secundario"
          aria-pressed={esFavorita}
          onClick={() => onToggleFavorito(cotizacion.id)}
        >
          {esFavorita ? 'Quitar de favoritos' : 'Marcar favorita'}
        </button>

        <Link className="enlace-detalle" to={`/criptomonedas/${cotizacion.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
}