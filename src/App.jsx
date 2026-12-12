import { useCallback, useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { ciudades } from './data/ciudades.js';
import { obtenerClima } from './services/clima.js';
import Inicio from './pages/Inicio.jsx';
import Detalle from './pages/Detalle.jsx';

export default function App() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const recargar = useCallback(() => setVersion(v => v + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setCargando(true);
    setError('');
    Promise.all(ciudades.map(ciudad => obtenerClima(ciudad, controller.signal)))
      .then(resultados => setDatos(resultados))
      .catch(err => { if (err.name !== 'AbortError') setError('No se pudieron cargar los datos. Revisá tu conexión e intentá de nuevo.'); })
      .finally(() => { if (!controller.signal.aborted) setCargando(false); });
    return () => controller.abort();
  }, [version]);

  const propiedades = { datos, cargando, error, recargar };
  return <>
    <header><nav><Link to="/">Inicio</Link><span>Goura Hari Munera Hernández</span></nav></header>
    <main><Routes>
      <Route path="/" element={<Inicio {...propiedades} />} />
      <Route path="/ciudad/:id" element={<Detalle {...propiedades} />} />
      <Route path="*" element={<><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></>} />
    </Routes></main>
    <footer>Datos meteorológicos: Open-Meteo.</footer>
  </>;
}
