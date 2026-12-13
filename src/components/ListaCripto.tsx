import type { CotizacionCripto } from '../types/crypto';
import { useFavoritosStore } from '../store/favoritosStore';
import { TarjetaCripto } from './TarjetaCripto';

interface ListaCriptoProps {
  cotizaciones: CotizacionCripto[];
}

export function ListaCripto({ cotizaciones }: ListaCriptoProps) {
  const favoritos = useFavoritosStore((state) => state.favoritos);
  const toggleFavorito = useFavoritosStore((state) => state.toggleFavorito);
  const cantidadVisible = cotizaciones.length;

  return (
    <section aria-labelledby="resultados-titulo" id="resultados-seccion">
      <div className="resultados-cabecera">
        <h2 id="resultados-titulo">Resultados</h2>
        <p className="conteo-resultados">
          Mostrando <strong>{cantidadVisible}</strong>{' '}
          {cantidadVisible === 1 ? 'criptomoneda' : 'criptomonedas'}
        </p>
      </div>

      {cantidadVisible === 0 ? (
        <p className="sin-coincidencias">
          No hay criptomonedas que coincidan con el filtro o búsqueda actual.
        </p>
      ) : (
        <div className="tarjetas-grid">
          {cotizaciones.map((item) => (
            <TarjetaCripto
              key={item.id}
              cotizacion={item}
              esFavorita={favoritos.includes(item.id)}
              onToggleFavorito={toggleFavorito}
            />
          ))}
        </div>
      )}
    </section>
  );
}