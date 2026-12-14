# Pulso Abierto

Aplicación web desarrollada con React, TypeScript y Vite para consultar cotizaciones actuales en USD de Bitcoin, Ethereum y Solana, filtrar y buscar criptomonedas, acceder a su vista de detalle y administrar favoritos con persistencia local.

## Enlaces del proyecto
- **Repositorio en GitHub:** https://github.com/joaco-CC-a11y/pulso-abierto-react
- **Sitio desplegado en Vercel:** https://pulso-abierto-react-gamma.vercel.app

## Tecnologías utilizadas
- React (`19.3.1`) y TypeScript
- Vite
- React Router (`react-router-dom`)
- Zustand (con middleware `persist` sobre `localStorage`)
- Zod
- Vitest y Testing Library
- ESLint

## Instalación y comandos disponibles

1. Instalar dependencias:
   ```bash
   npm install


## Mejora de mantenibilidad y configuración
- **Problema identificado:** duplicación visual y lógica del badge `"Favorita"` en `src/components/TarjetaCripto.tsx` y conflicto de configuración entre Vite y Vitest.
- **Cambio realizado:** se eliminó la duplicación en `TarjetaCripto.tsx`, se separó `vitest.config.ts` de `vite.config.ts` y se añadió `vercel.json` con `rewrites` hacia `/index.html` para el enrutamiento SPA en producción.
- **Comprobación sin regresiones:** se volvieron a ejecutar `npm test`, `npm run lint`, `npm run build`, `npm run preview` y las pruebas manuales de favoritos, navegación y recarga de rutas.

## Verificación final
- **Pruebas ejecutadas:** `npm test` y `npm run lint` completados sin errores bloqueantes.
- **Build generado correctamente:** `npm run build` ejecutado con éxito.
- **Preview comprobado:** `npm run preview` verificado comprobando carga, consultas, navegación, favoritos y sin errores bloqueantes en consola.
- **Despliegue realizado:** publicado en Vercel en `https://pulso-abierto-react-gamma.vercel.app` (verificada consulta, favoritos, formulario, diseño responsivo y recarga directa en `/criptomonedas/bitcoin`).
- **Fecha de verificación:** 13/12/2026.