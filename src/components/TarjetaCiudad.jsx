import { Link } from 'react-router-dom';
import { descripcionClima } from '../services/clima.js';

export default function TarjetaCiudad({ dato }) {
  return <article className="tarjeta">
    <h2>{dato.ciudad.nombre}</h2>
    <p className="temperatura">{Math.round(dato.actual.temperature_2m)} °C</p>
    <p>{descripcionClima(dato.actual.weather_code)}</p>
    <Link to={`/ciudad/${dato.ciudad.id}`}>Ver pronóstico</Link>
  </article>;
}
