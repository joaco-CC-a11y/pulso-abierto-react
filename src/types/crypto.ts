export type CriptoId = 'bitcoin' | 'ethereum' | 'solana';

export interface PrecioMoneda {
  usd: number;
}

export type RespuestaCoinGecko = Partial<Record<CriptoId, PrecioMoneda>>;

export interface CotizacionCripto {
  id: CriptoId;
  nombre: string;
  simbolo: string;
  precioUsd: number;
}

export type EstadoInterfaz = 'inicial' | 'carga' | 'resultado' | 'vacio' | 'error';

export type FiltroCripto = 'todas' | CriptoId;