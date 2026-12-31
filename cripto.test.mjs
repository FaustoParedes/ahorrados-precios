import assert from 'node:assert/strict'
import { test } from 'node:test'
import { armar, cierres } from './cripto.mjs'

const ahora = Date.parse('2026-12-31T22:00:00Z')
const vela = (fecha, cierre, volumen = '5') => [Date.parse(fecha), '1', '1', '1', String(cierre), volumen, Date.parse(fecha) + 86_399_999]

test('toma los días cerrados y no el que está en curso', () => {
  assert.deepEqual(cierres([vela('2026-12-29', 100), vela('2026-12-30', '101.5'), vela('2026-12-31', 200)], ahora), [['2026-12-30', 101.5], ['2026-12-29', 100]])
  assert.deepEqual(cierres([vela('2026-12-29', 100), vela('2026-12-30', 101, '0')], ahora), [['2026-12-29', 100]], 'sin operaciones no hubo cierre')
})

test('lo raro no se publica', () => {
  assert.throws(() => cierres({ code: -1121 }, ahora), /otra cosa/)
  assert.throws(() => cierres([], ahora), /sin cierres/)
  assert.throws(() => cierres([vela('2026-12-01', 1)], ahora), /sin cierres/)
  assert.throws(() => cierres([vela('2026-12-30', 'x')], ahora), /sin cierres/)
  assert.throws(() => cierres([vela('2026-12-29', 100), vela('2026-12-30', 5)], ahora), /de 100 a 5/)
})

test('cada una va en dólares y en pesos, con el dólar cripto del mismo día', () => {
  const p = armar({ BTC: [['2026-12-30', 90000], ['2026-12-29', 80000], ['2026-12-28', 1]], SHIB: [['2026-12-30', 0.0000085]] }, [['2026-12-30', 1500], ['2026-12-28', 1400]])
  assert.deepEqual(p['BTC.USD'], ['cripto', 'USD', 'Bitcoin', 90000, '2026-12-30', 80000, '2026-12-29'])
  assert.deepEqual(p['BTC.ARS'], ['cripto', 'ARS', 'Bitcoin', 135000000, '2026-12-30', 1400, '2026-12-28'])
  assert.deepEqual(p['SHIB.USD'], ['cripto', 'USD', 'Shiba Inu', 0.0000085, '2026-12-30'])
  assert.deepEqual(armar({ BTC: [['2026-12-30', 90000]] }, []), { 'BTC.USD': ['cripto', 'USD', 'Bitcoin', 90000, '2026-12-30'] })
})
