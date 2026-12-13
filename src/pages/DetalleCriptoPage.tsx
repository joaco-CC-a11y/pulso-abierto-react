import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFavoritosStore } from '../store/favoritosStore';
import type { CotizacionCripto, CriptoId, EstadoInterfaz } from '../types/crypto';
import {
  esCriptoIdValido,
  formatearNombreSimbolo,
  formatearUsd,
  obtenerDetalleCripto,
} from '../services/coingeckoService';

export function DetalleCriptoPage() {
  const { id } = useParams<{ id: string }>();
  const esIdValido = Boolean(id && esCriptoIdValido(id));
  const criptoId = esIdValido ? (id as CriptoId) : null;

  const esFavorita = useFavoritosStore((state) =>
    criptoId ? state.favoritos.includes(criptoId) : false,
  );
  const toggleFavorito = useFavoritosStore((state) => state.toggleFavorito);

  const [cotizacion, setCotizacion] = useState<CotizacionCripto | null>(null);
  const [estado, setEstado] = useState<EstadoInterfaz>(esIdValido ? 'carga' : 'error');
  const [mensajeError, setMensajeError] = useState<string>(
    esIdValido
      ? ''
      : `El identificador "${id ?? ''}" no corresponde a una criptomoneda admitida (bitcoin, ethereum o solana).`,
  );

  const cargarDetalle = async () => {
    if (!criptoId) {
      setEstado('error');
      setMensajeError(
        `El identificador "${id ?? ''}" no corresponde a una criptomoneda admitida (bitcoin, ethereum o solana).`,
      );
      return;
    }

    setEstado('carga');
    setMensajeError('');

    try {
      const encontrada = await obtenerDetalleCripto(criptoId);

      if (!encontrada) {
        setCotizacion(null);
        setEstado('vacio');
        setMensajeError('No se encontró información disponible para esta criptomoneda.');
        return;
      }

      setCotizacion(encontrada);
      setEstado('resultado');
    } catch (error: unknown) {
      const detalle =
        error instanceof Error ? error.message : 'Error al consultar la información de detalle.';
      setEstado('error');
      setMensajeError(detalle);
    }
  };

  useEffect(() => {
    let activo = true;

    const ejecutar = async () => {
      if (!criptoId) {
        if (!activo) return;
        setEstado('error');
        setMensajeError(
          `El identificador "${id ?? ''}" no corresponde a una criptomoneda admitida (bitcoin, ethereum o solana).`,
        );
        return;
      }

      setEstado('carga');
      setMensajeError('');

      try {
        const encontrada = await obtenerDetalleCripto(criptoId);
        if (!activo) return;

        if (!encontrada) {
          setCotizacion(null);
          setEstado('vacio');
          setMensajeError('No se encontró información disponible para esta criptomoneda.');
          return;
        }

        setCotizacion(encontrada);
        setEstado('resultado');
      } catch (error: unknown) {
        if (!activo) return;
        const detalle =
          error instanceof Error ? error.message : 'Error al consultar la información de detalle.';
        setEstado('error');
        setMensajeError(detalle);
      }
    };

    void ejecutar();

    return () => {
      activo = false;
    };
  }, [criptoId, id]);

  return (
    <section aria-labelledby="detalle-titulo">
      <div className="detalle-navegacion">
        <Link className="enlace-volver" to="/">
          ← Volver al listado de cotizaciones
        </Link>
      </div>

      {!esIdValido && (
        <div className="estado-box estado-error" role="alert">
          <h2 id="detalle-titulo">Criptomoneda no encontrada</h2>
          <p>{mensajeError}</p>
          <p>
            Monedas disponibles: <Link to="/criptomonedas/bitcoin">Bitcoin</Link>,{' '}
            <Link to="/criptomonedas/ethereum">Ethereum</Link> o{' '}
            <Link to="/criptomonedas/solana">Solana</Link>.
          </p>
        </div>
      )}

      {esIdValido && estado === 'carga' && (
        <div className="estado-box estado-carga" aria-live="polite">
          <h2 id="detalle-titulo">Cargando detalle...</h2>
          <p>Obteniendo cotización actualizada desde CoinGecko.</p>
        </div>
      )}

      {esIdValido && estado === 'error' && (
        <div className="estado-box estado-error" role="alert">
          <h2 id="detalle-titulo">No se pudo cargar el detalle</h2>
          <p>{mensajeError}</p>
          <button type="button" id="btn-reintentar" onClick={() => void cargarDetalle()}>
            Reintentar
          </button>
        </div>
      )}

      {esIdValido && estado === 'vacio' && (
        <div className="estado-box estado-vacio">
          <h2 id="detalle-titulo">Sin datos disponibles</h2>
          <p>{mensajeError}</p>
        </div>
      )}

      {esIdValido && estado === 'resultado' && cotizacion && (
        <article className="detalle-card">
          <div className="detalle-encabezado">
            <h2 id="detalle-titulo">
              {formatearNombreSimbolo(cotizacion.nombre, cotizacion.simbolo)}
            </h2>
            <button
              type="button"
              className="btn-secundario"
              aria-pressed={esFavorita}
              onClick={() => toggleFavorito(cotizacion.id)}
            >
              {esFavorita ? 'Quitar de favoritos' : 'Marcar favorita'}
            </button>
          </div>

          <dl className="detalle-datos">
            <div>
              <dt>Identificador</dt>
              <dd>{cotizacion.id}</dd>
            </div>
            <div>
              <dt>Símbolo</dt>
              <dd>{cotizacion.simbolo}</dd>
            </div>
            <div>
              <dt>Cotización actual (USD)</dt>
              <dd className="precio-usd">{formatearUsd(cotizacion.precioUsd)}</dd>
            </div>
            <div>
              <dt>Moneda de referencia</dt>
              <dd>Dólar estadounidense (USD)</dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  );
}