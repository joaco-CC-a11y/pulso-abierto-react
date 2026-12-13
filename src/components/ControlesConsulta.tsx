import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  consultaFormSchema,
  type ErroresFormularioConsulta,
  type ValoresFormularioConsulta,
} from '../schemas/consultaSchema';
import type { FiltroCripto } from '../types/crypto';

interface ControlesConsultaProps {
  terminoBusqueda: string;
  filtroMoneda: FiltroCripto;
  consultando: boolean;
  onCambiarBusqueda: (valor: string) => void;
  onCambiarFiltro: (valor: FiltroCripto) => void;
  onConsultar: () => void;
}

export function ControlesConsulta({
  terminoBusqueda,
  filtroMoneda,
  consultando,
  onCambiarBusqueda,
  onCambiarFiltro,
  onConsultar,
}: ControlesConsultaProps) {
  const [errores, setErrores] = useState<ErroresFormularioConsulta>({});

  const manejarCambioTexto = (evento: ChangeEvent<HTMLInputElement>) => {
    const nuevoValor = evento.target.value;
    onCambiarBusqueda(nuevoValor);
    if (errores.terminoBusqueda) {
      setErrores((prev) => ({ ...prev, terminoBusqueda: undefined }));
    }
  };

  const manejarCambioSelect = (evento: ChangeEvent<HTMLSelectElement>) => {
    const valor = evento.target.value as FiltroCripto;
    onCambiarFiltro(valor);
    if (errores.filtroMoneda) {
      setErrores((prev) => ({ ...prev, filtroMoneda: undefined }));
    }
  };

  const manejarSubmit = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();

    const payload: ValoresFormularioConsulta = {
      terminoBusqueda,
      filtroMoneda,
    };

    const resultado = consultaFormSchema.safeParse(payload);

    if (!resultado.success) {
      const campoErrores = resultado.error.flatten().fieldErrors;
      setErrores({
        terminoBusqueda: campoErrores.terminoBusqueda?.[0],
        filtroMoneda: campoErrores.filtroMoneda?.[0],
      });
      return;
    }

    setErrores({});
    onConsultar();
  };

  return (
    <section aria-labelledby="consulta-titulo">
      <h2 id="consulta-titulo">Consultar y filtrar cotizaciones</h2>

      <form onSubmit={manejarSubmit} noValidate>
        <div className="campo-grupo">
          <label htmlFor="busqueda-cripto">Buscar por nombre o símbolo</label>
          <input
            id="busqueda-cripto"
            name="busquedaCripto"
            type="text"
            value={terminoBusqueda}
            onChange={manejarCambioTexto}
            placeholder="Ej.: Bitcoin, ETH, Solana"
            aria-invalid={Boolean(errores.terminoBusqueda)}
            aria-describedby={errores.terminoBusqueda ? 'error-busqueda' : undefined}
          />
          {errores.terminoBusqueda && (
            <p id="error-busqueda" className="mensaje-error" role="alert">
              ⚠ Error de validación: {errores.terminoBusqueda}
            </p>
          )}
        </div>

        <div className="campo-grupo">
          <label htmlFor="filtro-moneda">Criptomoneda a mostrar</label>
          <select
            id="filtro-moneda"
            name="filtroMoneda"
            value={filtroMoneda}
            onChange={manejarCambioSelect}
            aria-invalid={Boolean(errores.filtroMoneda)}
            aria-describedby={errores.filtroMoneda ? 'error-filtro' : undefined}
          >
            <option value="todas">Todas (Bitcoin, Ethereum y Solana)</option>
            <option value="bitcoin">Bitcoin (BTC)</option>
            <option value="ethereum">Ethereum (ETH)</option>
            <option value="solana">Solana (SOL)</option>
          </select>
          {errores.filtroMoneda && (
            <p id="error-filtro" className="mensaje-error" role="alert">
              ⚠ Error de validación: {errores.filtroMoneda}
            </p>
          )}
        </div>

        <div className="acciones-form">
          <button type="submit" disabled={consultando}>
            {consultando ? 'Consultando...' : 'Consultar precios'}
          </button>
        </div>
      </form>
    </section>
  );
}