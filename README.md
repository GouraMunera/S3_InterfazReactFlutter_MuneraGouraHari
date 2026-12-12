# Clima en Costa Rica

Proyecto de Goura Hari Munera Hernández para la semana 3. Muestra las condiciones actuales de San José, Limón, Liberia y Quepos, permite buscar una ciudad y abrir su pronóstico.

Se hizo con React y Vite. La navegación usa React Router. Los datos se consultan con `fetch` a la API de Open-Meteo (`https://api.open-meteo.com/v1/forecast`). La información cambia según la consulta y requiere conexión a Internet.

## Ejecutar

Se necesita Node.js. En la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abrir la dirección local que aparece en la terminal. Para comprobar la compilación: `npm run build`.

## Organización

- `src/pages`: vista principal y vista del pronóstico.
- `src/components`: tarjeta reutilizable de ciudad.
- `src/services`: consulta de la API y textos del clima.
- `src/data`: ciudades y coordenadas.

`App.jsx` conserva los datos, el estado de carga y el error con `useState`. `useEffect` consulta la API al iniciar y al pulsar «Actualizar datos». La búsqueda se guarda en la vista principal; cada tarjeta abre una ruta de detalle. Si la consulta falla, se muestra un mensaje y se puede reintentar.

## Decisiones

Se consultan cuatro ciudades fijas para mantener la interfaz sencilla. Las coordenadas están en un archivo separado; así se pueden cambiar sin modificar la vista. La misma tarjeta sirve para todas las ciudades y se reutilizan los datos al navegar entre pantallas.
