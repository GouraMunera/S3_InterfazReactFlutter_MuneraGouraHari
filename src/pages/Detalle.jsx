import { Link, useParams } from 'react-router-dom';
import { ciudades } from '../data/ciudades.js';
import { descripcionClima, fechaLocal } from '../services/clima.js';

export default function Detalle({ datos, cargando, error, recargar }) {
  const { id } = useParams();
  const ciudad = ciudades.find(item => item.id === id);
  const dato = datos.find(item => item.ciudad.id === id);
  if (!ciudad) return <><h1>Ciudad no encontrada</h1><Link to="/">Volver al inicio</Link></>;
  return <>
    <Link to="/">← Volver a las ciudades</Link>
    <h1>Clima en {ciudad.nombre}</h1>
    {cargando && <p role="status">Cargando datos del clima…</p>}
    {error && <p role="alert" className="error">{error} <button type="button" onClick={recargar}>Reintentar</button></p>}
    {!cargando && !dato && !error && <p>No hay información disponible.</p>}
    {dato && <>
      <p className="temperatura">{Math.round(dato.actual.temperature_2m)} °C</p>
      <p>{descripcionClima(dato.actual.weather_code)} · Humedad: {dato.actual.relative_humidity_2m ?? '—'} % · Viento: {dato.actual.wind_speed_10m ?? '—'} km/h</p>
      <h2>Próximos días</h2>
      <div className="pronostico">{dato.dias.time.map((fecha, i) => <article key={fecha} className="dia">
        <h3>{fechaLocal(fecha)}</h3>
        <p>{descripcionClima(dato.dias.weather_code?.[i])}</p>
        <p>Máxima: {dato.dias.temperature_2m_max?.[i] ?? '—'} °C</p>
        <p>Mínima: {dato.dias.temperature_2m_min?.[i] ?? '—'} °C</p>
        <p>Precipitación: {dato.dias.precipitation_sum?.[i] ?? '—'} mm</p>
      </article>)}</div>
    </>}
  </>;
}
