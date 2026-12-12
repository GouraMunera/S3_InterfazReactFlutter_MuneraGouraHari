import { useState } from 'react';
import TarjetaCiudad from '../components/TarjetaCiudad.jsx';

export default function Inicio({ datos, cargando, error, recargar }) {
  const [busqueda, setBusqueda] = useState('');
  const visibles = datos.filter(dato => dato.ciudad.nombre.toLocaleLowerCase('es').includes(busqueda.trim().toLocaleLowerCase('es')));
  return <>
    <h1>Clima en Costa Rica</h1>
    <p>Condiciones actuales y pronóstico de cuatro ciudades.</p>
    <div className="controles">
      <label htmlFor="busqueda">Buscar ciudad</label>
      <input id="busqueda" value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Por ejemplo: Limón" />
      <button type="button" onClick={recargar} disabled={cargando}>Actualizar datos</button>
    </div>
    {cargando && <p role="status">Cargando datos del clima…</p>}
    {error && <p role="alert" className="error">{error} <button type="button" onClick={recargar}>Reintentar</button></p>}
    {!cargando && !error && datos.length === 0 && <p role="status">No hay datos disponibles.</p>}
    {!cargando && datos.length > 0 && visibles.length === 0 && <p role="status">No se encontró esa ciudad.</p>}
    <div className="tarjetas">{visibles.map(dato => <TarjetaCiudad key={dato.ciudad.id} dato={dato} />)}</div>
  </>;
}
