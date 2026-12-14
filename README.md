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
- Se corrigió la duplicación del badge `"Favorita"` en `src/components/TarjetaCripto.tsx` para evitar repeticiones visuales y de lógica.
- Se separó la configuración de pruebas en `vitest.config.ts` respecto de `vite.config.ts` para evitar conflictos de tipado y compilación.
- Se agregó `vercel.json` con regla de `rewrites` hacia `/index.html` para que las rutas de la SPA (como `/criptomonedas/bitcoin`) funcionen al recargar en producción.

## Verificación final
- Se validó el proyecto en local con `npm test`, `npm run lint` y `npm run build` sin errores bloqueantes.
- Se verificó el funcionamiento en producción en `https://pulso-abierto-react-gamma.vercel.app`: consulta de cotizaciones, filtros y búsqueda, gestión de favoritos, vista de detalle y recarga directa sobre `/criptomonedas/bitcoin` sin error 404.