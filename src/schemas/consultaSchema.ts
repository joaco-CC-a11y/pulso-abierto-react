import { z } from 'zod';

export const OPCIONES_FILTRO = ['todas', 'bitcoin', 'ethereum', 'solana'] as const;

export const consultaFormSchema = z.object({
  terminoBusqueda: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || val.length >= 2, {
      message: 'Ingresá al menos 2 caracteres (sin contar espacios) o dejá el campo vacío.',
    }),
  filtroMoneda: z.enum(OPCIONES_FILTRO, {
    error: 'Seleccioná una opción de moneda válida.',
  }),
});

export type ValoresFormularioConsulta = z.infer<typeof consultaFormSchema>;

export interface ErroresFormularioConsulta {
  terminoBusqueda?: string;
  filtroMoneda?: string;
}