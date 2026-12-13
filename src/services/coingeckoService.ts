import type { CotizacionCripto, CriptoId, RespuestaCoinGecko } from '../types/crypto';


const ENDPOINT_COINGECKO =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

const METADATOS_CRIPTO: Record<CriptoId, { nombre: string; simbolo: string }> = {
  bitcoin: { nombre: 'Bitcoin', simbolo: 'BTC' },
  ethereum: { nombre: 'Ethereum', simbolo: 'ETH' },
  solana: { nombre: 'Solana', simbolo: 'SOL' },
};

const IDS_SOPORTADOS: CriptoId[] = ['bitcoin', 'ethereum', 'solana'];

export function esCriptoIdValido(valor: string): valor is CriptoId {
  return IDS_SOPORTADOS.includes(valor as CriptoId);
}

export function formatearUsd(valor: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(valor);
}

export function formatearNombreSimbolo(nombre: string, simbolo: string): string {
  return `${nombre} (${simbolo})`;
}

export function normalizarCotizaciones(data: RespuestaCoinGecko): CotizacionCripto[] {
  const items: CotizacionCripto[] = [];

  for (const id of IDS_SOPORTADOS) {
    const precio = data[id]?.usd;
    if (typeof precio === 'number' && Number.isFinite(precio)) {
      items.push({
        id,
        nombre: METADATOS_CRIPTO[id].nombre,
        simbolo: METADATOS_CRIPTO[id].simbolo,
        precioUsd: precio,
      });
    }
  }

  return items;
}

export async function obtenerCotizacionesCripto(signal?: AbortSignal): Promise<CotizacionCripto[]> {
  const parametrosUrl = new URLSearchParams(window.location.search);
  if (parametrosUrl.get('simular') === 'vacio') {
    return [];
  }

  const respuesta = await fetch(ENDPOINT_COINGECKO, { signal });
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al consultar CoinGecko.`);
  }

  const json: unknown = await respuesta.json();
  if (typeof json !== 'object' || json === null || Array.isArray(json)) {
    throw new Error('La respuesta recibida no tiene un formato JSON válido.');
  }

  return normalizarCotizaciones(json as RespuestaCoinGecko);
}

export async function obtenerDetalleCripto(
  id: CriptoId,
  signal?: AbortSignal,
): Promise<CotizacionCripto | null> {
  const cotizaciones = await obtenerCotizacionesCripto(signal);
  return cotizaciones.find((item) => item.id === id) ?? null;
}