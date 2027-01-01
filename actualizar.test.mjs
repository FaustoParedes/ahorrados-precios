import assert from 'node:assert/strict'
import { test } from 'node:test'
import { diaDeCierre, hayCierreNuevo, huellaDe, juntar, PANELES, variante } from './actualizar.mjs'

const f = (symbol, c, v = 10) => ({ symbol, c, v })
const consulta = (filas) => ({ ...Object.fromEntries(Object.keys(PANELES).map((p) => [p, []])), ...filas })

test('guarda los dos últimos cierres, por unidad', () => {
  const uno = juntar({}, consulta({ arg_cedears: [f('AAPL', 21000)], arg_bonds: [f('AL30', 88930)] }), '2026-12-28')
  assert.deepEqual(uno, { AAPL: ['cedear', 'ARS', 'Apple', 21000, '2026-12-28'], AL30: ['bono', 'ARS', '', 889.3, '2026-12-28'] })
  const dos = juntar(uno, consulta({ arg_cedears: [f('AAPL', 21400)], arg_bonds: [f('AL30', 90000, 0)] }), '2026-12-29')
  assert.deepEqual(dos.AAPL, ['cedear', 'ARS', 'Apple', 21400, '2026-12-29', 21000, '2026-12-28'])
  assert.deepEqual(dos.AL30, uno.AL30, 'sin operaciones queda el último, con su fecha')
  assert.deepEqual(juntar(dos, consulta({ arg_cedears: [f('AAPL', 21500)] }), '2026-12-29').AAPL.slice(3), [21500, '2026-12-29', 21000, '2026-12-28'])
  assert.deepEqual(juntar(uno, consulta({}), '2028-01-01'), {}, 'uno que dejó de cotizar hace más de un año')
})

test('distingue pesos de dólares', () => {
  const p = new Map(Object.entries({ AAPL: 29620, AMD: 40000, BA: 14000, BB: 8400, C: 60000, BMA: 10360, GOOGL: 9000, YPFD: 6680, BBDC3: 4100 }))
  const de = (codigo, precio, tipo = 'cedear') => variante(codigo, precio, tipo, p)
  for (const [codigo, precio] of [['AAPL', 29620], ['AMD', 40000], ['BBD', 4255], ['YPFD', 6680], ['SCHW', 1], ['BA37D', 107980]])
    assert.equal(de(codigo, precio, codigo === 'BA37D' ? 'bono' : 'cedear').moneda, 'ARS', codigo)
  for (const [codigo, precio, base] of [['AAPLD', 17.93, 'AAPL'], ['BAD', 8.5, 'BA'], ['C.D', 36, 'C'], ['BMA.D', 6.24, 'BMA'], ['GOGLD', 5.13, 'GOOGL'], ['YPFDD', 4.03, 'YPFD'], ['BBDCD', 2.7, 'BBDC3']])
    assert.deepEqual(de(codigo, precio), { moneda: 'USD', base }, codigo)
  assert.equal(de('AAPLC', 16.97), null)
  assert.equal(de('BAC', 8), null, 'es Boeing, no Bank of America')
  assert.deepEqual(de('AL30D', 53.62, 'bono'), { moneda: 'USD', base: 'AL30' })
  assert.equal(variante('AAPLD', 17.9, 'cedear', new Map()), null, 'sin la de pesos no se sabe')
  assert.equal(variante('AMD', 40000, 'cedear', new Map()).moneda, 'ARS')
  assert.equal(de('PBM27', 101.25, 'bono').moneda, 'ARS')
})

test('lo que venga roto no entra', () => {
  const malas = [f('AAPL', null), f('AAPL', 'x'), f('AAPL', 1e300), f('AAPL', -1), f('<b>', 5), f(null, 5), f('__proto__', 5), f('AAPL', 5, 0)]
  assert.deepEqual(juntar({}, consulta({ arg_cedears: malas }), '2026-12-29'), {})
})

test('un salto enorme se deja pasar recién a los cinco días', () => {
  const antes = juntar({}, consulta({ arg_cedears: [f('AAPL', 20000)] }), '2026-12-21')
  const dividida = consulta({ arg_cedears: [f('AAPL', 2000)] })
  assert.equal(juntar(antes, dividida, '2026-12-22').AAPL[3], 20000)
  assert.equal(juntar(antes, dividida, '2026-12-28').AAPL[3], 2000)
})

test('un feriado no repite el cierre anterior', () => {
  const ayer = huellaDe({ x: [f('A', 1), f('B', 2), f('C', 3)] })
  assert.equal(hayCierreNuevo({}, ayer), true)
  assert.equal(hayCierreNuevo(ayer, ayer), false)
  assert.equal(hayCierreNuevo(ayer, huellaDe({ x: [f('A', 1, 0)] })), false)
  assert.equal(hayCierreNuevo(ayer, huellaDe({ x: [f('A', 1, 11), f('B', 2, 5), f('C', 3)] })), true)
})

test('solo cuenta como cierre un día hábil después de las 17:30 de Argentina', () => {
  assert.equal(diaDeCierre(new Date('2026-12-30T21:30Z')), '2026-12-30')
  assert.equal(diaDeCierre(new Date('2026-12-31T02:59Z')), '2026-12-30')
  assert.equal(diaDeCierre(new Date('2026-12-31T03:10Z')), '2026-12-30', 'de madrugada, el del día anterior')
  assert.equal(diaDeCierre(new Date('2026-12-31T12:59Z')), '2026-12-30')
  assert.equal(diaDeCierre(new Date('2026-12-31T13:00Z')), '')
  assert.equal(diaDeCierre(new Date('2027-01-02T05:00Z')), '2027-01-01', 'la madrugada del sábado vale para el viernes')
  assert.equal(diaDeCierre(new Date('2027-01-04T05:00Z')), '')
  assert.equal(diaDeCierre(new Date('2026-12-30T20:00Z')), '')
  assert.equal(diaDeCierre(new Date('2027-01-02T21:30Z')), '')
})
