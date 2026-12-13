# Pulso Abierto

Aplicación web construida con React, TypeScript y Vite para seguir en tiempo real el valor de las principales criptomonedas, aplicar filtros de búsqueda, explorar detalles individuales y gestionar una selección de monedas favoritas.

El sistema obtiene los datos de Bitcoin, Ethereum y Solana conectándose a la API pública de CoinGecko.

**Demo en vivo:** https://vercel.app

## Stack tecnológico

- **React 19** y **TypeScript** para el desarrollo de la interfaz y tipado estático.
- **Vite** como entorno de desarrollo y empaquetador.
- **React Router** para el enrutamiento entre vistas.
- **Zustand** para el manejo del estado global y favoritos.
- **CoinGecko API** como fuente de cotizaciones.
- **Vitest** y **React Testing Library** para las pruebas unitarias y de componentes.
- **ESLint** para mantener la calidad y consistencia del código.

## Prerrequisitos

Antes de comenzar, asegurate de tener instalado:

- **Node.js** (versión `20.19+` o `22.12+`)
- **npm**

## Guía de instalación y uso local

1. **Clonar el proyecto:**

```bash
git clone https://github.com
```

2. **Acceder al directorio:**

```bash
cd pulso-abierto-react
```

3. **Instalar las dependencias exactas:**

```bash
npm ci
```

4. **Levantar el entorno de desarrollo:**

```bash
npm run dev
```

Una vez iniciado, ingresá desde tu navegador a la dirección local que te indique Vite en la consola.

## Scripts disponibles

| Script | Función |
|---|---|
| `npm run dev` | Levanta el servidor local en modo desarrollo. |
| `npm run build` | Valida los tipos de TypeScript y compila el proyecto para producción. |
| `npm run preview` | Previsualiza localmente la build de producción generada. |
| `npm run lint` | Analiza el código en busca de errores de estilo o sintaxis con ESLint. |
| `npm test` | Inicia Vitest en modo observación interactivo. |
| `npm run test:run` | Corre la suite completa de pruebas automatizadas una única vez. |

## Ejecución de pruebas

Para validar el funcionamiento de servicios, componentes y pantallas mediante Vitest y React Testing Library:

```bash
npm run test:run
```

## Compilación para producción

Si querés generar el paquete optimizado y probarlo localmente antes de subir cambios:

1. Compilar el proyecto:

```bash
npm run build
```

2. Iniciar la vista previa:

```bash
npm run preview
```

Vite te mostrará la URL local donde podrás verificar el resultado final.

## Características principales

- Consulta actualizada de cotizaciones de criptomonedas.
- Búsqueda por nombre, selección de moneda y filtrado rápido.
- Vista con información detallada de cada activo.
- Gestión de monedas favoritas con almacenamiento persistente en `localStorage`.
- Feedback visual para estados de carga, listas vacías y errores de red.
- Navegación fluida mediante React Router.

## Refactorización y mantenibilidad

En la etapa de revisión final se detectó que la lógica para formatear montos de dinero estaba repetida en `CryptoCard` y `CryptoDetailPage`.

Para evitar código duplicado y facilitar el mantenimiento, se extrajo esa responsabilidad a una función auxiliar dedicada:

`src/utils/formatCurrency.ts`

Esta utilidad centraliza el formato de divisas apoyándose en `Intl.NumberFormat`. Tras aplicar la mejora, se comprobó que tanto la compilación con TypeScript como todos los tests automatizados funcionaran sin problemas.

## Despliegue continuo

La aplicación se encuentra alojada en **Vercel** bajo la siguiente dirección:

**https://vercel.app**

El repositorio está vinculado directamente con GitHub, por lo que cada actualización enviada a la rama principal dispara un despliegue automático.

## Variables de entorno

Por el momento, la aplicación funciona directamente sin necesidad de configurar archivos `.env` ni claves privadas.