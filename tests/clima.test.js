import test from 'node:test';
import assert from 'node:assert/strict';
import { descripcionClima, fechaLocal, obtenerClima } from '../src/services/clima.js';

test('clasifica condiciones conocidas y desconocidas', () => {
  assert.equal(descripcionClima(0), 'Despejado');
  assert.equal(descripcionClima(61), 'Lluvia');
  assert.equal(descripcionClima(999), 'Condiciones variables');
});

test('fecha del pronóstico conserva el día indicado', () => {
  assert.match(fechaLocal('2026-12-12'), /12/);
});

test('consulta y valida la respuesta de la API', async () => {
  const anterior = globalThis.fetch;
  globalThis.fetch = async url => {
    assert.match(url, /latitude=9.93/);
    return { ok: true, json: async () => ({ current: { temperature_2m: 24 }, daily: { time: ['2026-12-12'] } }) };
  };
  try { assert.equal((await obtenerClima({ nombre: 'San José', lat: 9.93, lon: -84.08 })).actual.temperature_2m, 24); }
  finally { globalThis.fetch = anterior; }
});

test('rechaza respuestas incompletas', async () => {
  const anterior = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ current: {} }) });
  try { await assert.rejects(obtenerClima({ lat: 9, lon: -84 }), /incompleta/); }
  finally { globalThis.fetch = anterior; }
});
