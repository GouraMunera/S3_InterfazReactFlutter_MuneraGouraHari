const BASE = 'https://api.open-meteo.com/v1/forecast';

export async function obtenerClima(ciudad, signal) {
  const params = new URLSearchParams({
    latitude: ciudad.lat, longitude: ciudad.lon,
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code',
    forecast_days: '4', timezone: 'America/Costa_Rica'
  });
  const respuesta = await fetch(`${BASE}?${params}`, { signal });
  if (!respuesta.ok) throw new Error('No se pudo consultar el clima.');
  const datos = await respuesta.json();
  if (typeof datos.current?.temperature_2m !== 'number' || !Array.isArray(datos.daily?.time)) {
    throw new Error('La respuesta del servicio está incompleta.');
  }
  return { ciudad, actual: datos.current, dias: datos.daily };
}

export function descripcionClima(codigo) {
  if (codigo === 0) return 'Despejado';
  if ([1, 2, 3].includes(codigo)) return 'Nublado parcialmente';
  if ([45, 48].includes(codigo)) return 'Neblina';
  if ([51, 53, 55, 56, 57].includes(codigo)) return 'Llovizna';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(codigo)) return 'Lluvia';
  if ([95, 96, 99].includes(codigo)) return 'Tormenta';
  return 'Condiciones variables';
}

export function fechaLocal(fecha) {
  return new Intl.DateTimeFormat('es-CR', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${fecha}T12:00:00Z`));
}
