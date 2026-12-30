import assert from 'node:assert/strict'
import { test } from 'node:test'
import { atrasado, leer } from './inflacion.mjs'

const meses = Array.from({ length: 119 }, (_, i) => new Date(Date.UTC(2016, 11 + i)).toISOString().slice(0, 7).replace('-', ''))
const csv = (cambio = (f) => f) => ['Codigo;Descripcion;Clasificador;Periodo;Indice_IPC;v_m_IPC;v_i_a_IPC;Region',
  ...meses.flatMap((m, i) => [`0;NIVEL GENERAL;x;${m};${100 + i},5;NA;NA;Nacional`, `0;NIVEL GENERAL;x;${m};9;NA;NA;GBA`, `01;Alimentos;x;${m};7;NA;NA;Nacional`]).map(cambio)].join('\r\n')

test('toma solo el nivel general del país', () => {
  const indices = leer(csv())
  assert.equal(Object.keys(indices).length, 119)
  assert.equal(indices['2016-12'], 100.5)
  assert.equal(indices['2026-10'], 218.5)
})

test('si algo no cierra, falla y queda el dato anterior', () => {
  const en = (mes, por) => (f) => (f.includes(mes) && f.startsWith('0;') && f.endsWith('Nacional') ? por(f) : f)
  assert.throws(() => leer('<html>'), /columnas/)
  assert.throws(() => leer(csv(en('202005', () => ''))), /viene 2020-06/)
  assert.throws(() => leer(csv(en('202610', (f) => f.replace('218,5', '2185')))), /2026-10/)
  assert.throws(() => leer(csv(en('202610', (f) => f.replace('218,5', 'NA')))), /NaN/)
  assert.throws(() => leer(csv(), { '2026-09': 300, '2026-10': 218.5 }), /era 300/)
  assert.equal(leer(csv(), { '2026-09': 217.5, '2026-10': 280 })['2026-10'], 218.5, 'el último se puede corregir')
  assert.throws(() => leer(csv(), { '2026-11': 219.5 }), /2026-11/, 'un archivo más viejo')
})

test('avisa recién cuando el dato está viejo', () => {
  assert.equal(atrasado('2026-10', new Date('2026-12-31T12:00Z')), false)
  assert.equal(atrasado('2026-10', new Date('2027-01-01T12:00Z')), true)
})
