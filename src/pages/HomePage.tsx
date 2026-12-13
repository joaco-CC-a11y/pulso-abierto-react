import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ControlesConsulta } from '../components/ControlesConsulta';
import { EstadoOperacion } from '../components/EstadoOperacion';
import { ListaCripto } from '../components/ListaCripto';
import { obtenerCotizacionesCripto } from '../services/coingeckoService';
import type { CotizacionCripto, EstadoInterfaz, FiltroCripto } from '../types/crypto';

export function HomePage() {
  const [cotizaciones, setCotizaciones] = useState<CotizacionCripto[]>([]);
  const [estado, setEstado] = useState<EstadoInterfaz>('inicial');
  const [mensajeEstado, setMensajeEstado] = useState<string>(
    'Estado inicial: todavía no se realizó ninguna consulta. Presioná "Consultar precios".',
  );
  const [terminoBusqueda, setTerminoBusqueda] = useState<string>('');
  const [filtroMoneda, setFiltroMoneda] = useState<FiltroCripto>('todas');
  const [consultando, setConsultando] = useState<boolean>(false);

  const solicitudActivaRef = useRef<number>(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const ejecutarConsulta = useCallback(async () => {
    solicitudActivaRef.current += 1;
    const idSolicitudActual = solicitudActivaRef.current;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setConsultando(true);
    setEstado('carga');
    setMensajeEstado('Cargando precios actuales en USD desde CoinGecko...');

    try {
      const datos = await obtenerCotizacionesCripto(controller.signal);

      if (idSolicitudActual !== solicitudActivaRef.current) {
        return;
      }

      setCotizaciones(datos);

      if (datos.length === 0) {
        setEstado('vacio');
        setMensajeEstado(
          'La consulta se completó correctamente, pero no hay cotizaciones disponibles para mostrar.',
        );
        return;
      }

      setEstado('resultado');
      setMensajeEstado(`Se obtuvieron ${datos.length} cotizaciones actualizadas en USD.`);
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }

      if (idSolicitudActual !== solicitudActivaRef.current) {
        return;
      }

      const detalle =
        error instanceof Error
          ? error.message
          : 'Ocurrió un problema inesperado al consultar la API.';

      setEstado('error');
      setMensajeEstado(
        `No se pudieron obtener los precios (${detalle}). Podés volver a intentarlo.`,
      );
    } finally {
      if (idSolicitudActual === solicitudActivaRef.current) {
        setConsultando(false);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const cotizacionesFiltradas = useMemo(() => {
    const busquedaNormalizada = terminoBusqueda.trim().toLowerCase();

    return cotizaciones.filter((item) => {
      const coincideMoneda = filtroMoneda === 'todas' || item.id === filtroMoneda;
      const coincideTexto =
        busquedaNormalizada.length === 0 ||
        item.nombre.toLowerCase().includes(busquedaNormalizada) ||
        item.simbolo.toLowerCase().includes(busquedaNormalizada) ||
        item.id.toLowerCase().includes(busquedaNormalizada);

      return coincideMoneda && coincideTexto;
    });
  }, [cotizaciones, filtroMoneda, terminoBusqueda]);

  return (
    <>
      <ControlesConsulta
        terminoBusqueda={terminoBusqueda}
        filtroMoneda={filtroMoneda}
        consultando={consultando}
        onCambiarBusqueda={setTerminoBusqueda}
        onCambiarFiltro={setFiltroMoneda}
        onConsultar={() => void ejecutarConsulta()}
      />

      <EstadoOperacion
        estado={estado}
        mensaje={mensajeEstado}
        onReintentar={() => void ejecutarConsulta()}
      />

      {estado === 'resultado' && <ListaCripto cotizaciones={cotizacionesFiltradas} />}
    </>
  );
}