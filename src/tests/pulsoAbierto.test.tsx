import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { obtenerCotizacionesCripto } from '../services/coingeckoService';
import { useFavoritosStore } from '../store/favoritosStore';

const mockRespuestaExitosa = {
  bitcoin: { usd: 65000 },
  ethereum: { usd: 3200 },
  solana: { usd: 150 },
};

describe('Pulso Abierto - Actividad 3', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    globalThis.localStorage?.clear?.();
    useFavoritosStore.setState({ favoritos: [] });
    window.history.pushState({}, '', '/');
  });

  it('A. Permite marcar y desmarcar una criptomoneda como favorita reflejándolo en la interfaz', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockRespuestaExitosa,
    } as Response);

    render(<App />);
    await user.click(screen.getByRole('button', { name: /consultar precios/i }));

    await screen.findByRole('heading', { name: /bitcoin \(btc\)/i });
    const botonesMarcar = screen.getAllByRole('button', { name: /marcar favorita/i });
    await user.click(botonesMarcar[0]);

    const botonQuitar = screen.getByRole('button', { name: /quitar de favoritos/i });
    expect(botonQuitar).toHaveAttribute('aria-pressed', 'true');

    await user.click(botonQuitar);
    expect(screen.getAllByRole('button', { name: /marcar favorita/i })[0]).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('B. Muestra estado de carga y luego los resultados al consultar', async () => {
    const user = userEvent.setup();
    let resolverFetch!: (value: Response) => void;

    vi.spyOn(globalThis, 'fetch').mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolverFetch = resolve;
        }),
    );

    render(<App />);
    await user.click(screen.getByRole('button', { name: /consultar precios/i }));

    expect(screen.getByText(/cargando precios actuales en usd/i)).toBeInTheDocument();

    resolverFetch({
      ok: true,
      status: 200,
      json: async () => mockRespuestaExitosa,
    } as Response);

    expect(await screen.findByRole('heading', { name: /bitcoin \(btc\)/i })).toBeInTheDocument();
  });

  it('C. Muestra mensaje de error y botón de reintentar ante un fallo de consulta', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(new Error('Fallo de red simulado'))
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => mockRespuestaExitosa,
      } as Response);

    render(<App />);
    await user.click(screen.getByRole('button', { name: /consultar precios/i }));

    expect(
      await screen.findByText(/no se pudieron obtener los precios/i),
    ).toBeInTheDocument();

    const btnReintentar = screen.getByRole('button', { name: /reintentar consulta/i });
    await user.click(btnReintentar);

    expect(await screen.findByRole('heading', { name: /bitcoin \(btc\)/i })).toBeInTheDocument();
  });

  it('D. Servicio normaliza respuesta exitosa y lanza error cuando ok es false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockRespuestaExitosa,
    } as Response);

    const normalizados = await obtenerCotizacionesCripto();
    expect(normalizados).toEqual([
      { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC', precioUsd: 65000 },
      { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH', precioUsd: 3200 },
      { id: 'solana', nombre: 'Solana', simbolo: 'SOL', precioUsd: 150 },
    ]);

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: async () => ({}),
    } as Response);

    await waitFor(async () => {
      await expect(obtenerCotizacionesCripto()).rejects.toThrow(/503/);
    });
  });
});