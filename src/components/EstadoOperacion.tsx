import type { EstadoInterfaz } from '../types/crypto';

interface EstadoOperacionProps {
  estado: EstadoInterfaz;
  mensaje: string;
  onReintentar: () => void;
}

export function EstadoOperacion({ estado, mensaje, onReintentar }: EstadoOperacionProps) {
  return (
    <section aria-live="polite" id="estado-region">
      <h2 className="visually-hidden">Estado de la consulta</h2>
      <div className={`estado-box estado-${estado}`}>
        <p>{mensaje}</p>
        {estado === 'error' && (
          <button type="button" id="btn-reintentar" onClick={onReintentar}>
            Reintentar consulta
          </button>
        )}
      </div>
    </section>
  );
}