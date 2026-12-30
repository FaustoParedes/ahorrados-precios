// Busca el índice de precios al consumidor en el INDEC y guarda el nacional, mes por mes.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const DIRECCION = 'https://www.indec.gob.ar/ftp/cuadros/economia/serie_ipc_divisiones.csv'
const siguiente = (mes) => new Date(Date.UTC(Number(mes.slice(0, 4)), Number(mes.slice(5)), 1)).toISOString().slice(0, 7)

// Falla ante cualquier cosa rara: es preferible quedarse con el dato anterior que publicar uno equivocado.
export function leer(csv, antes = {}) {
  const [titulos, ...filas] = csv.split(/\r?\n/).filter(Boolean).map((f) => f.split(';'))
  const [codigo, periodo, indice, region] = ['Codigo', 'Periodo', 'Indice_IPC', 'Region'].map((t) => titulos.indexOf(t))
  if ([codigo, periodo, indice, region].includes(-1)) throw new Error(`Cambiaron las columnas: ${titulos}`)
  const pares = filas.filter((f) => f[codigo] === '0' && f[region] === 'Nacional')
    .map((f) => [f[periodo].replace(/^(\d{4})(\d{2})$/, '$1-$2'), Number(f[indice].replace(',', '.'))])
    .sort(([a], [b]) => (a < b ? -1 : 1))
  if (pares.length < 100) throw new Error(`Vinieron solo ${pares.length} meses`)
  pares.forEach(([mes, valor], i) => {
    const [mesAnterior, anterior] = pares[i - 1] ?? []
    if (!/^20\d{2}-(0[1-9]|1[0-2])$/.test(mes) || !(valor > 0)) throw new Error(`${mes}: ${valor}`)
    if (anterior && mes !== siguiente(mesAnterior)) throw new Error(`Después de ${mesAnterior} viene ${mes}`)
    if (anterior && (valor > anterior * 1.5 || valor < anterior / 1.5)) throw new Error(`${mes}: de ${anterior} a ${valor}`)
  })
  const indices = Object.fromEntries(pares)
  // El INDEC no cambia los meses viejos. El último sí se puede corregir, por si salió con un error.
  const ultimo = Object.keys(antes).at(-1)
  for (const [mes, valor] of Object.entries(antes)) if (!(Math.abs(indices[mes] / valor - 1) < (mes === ultimo ? 1 : 0.001))) throw new Error(`${mes} era ${valor} y ahora es ${indices[mes]}`)
  return indices
}

// Con dos meses de atraso ya tendría que haber salido uno nuevo.
export const atrasado = (ultimo, ahora) => siguiente(siguiente(siguiente(ultimo))) <= ahora.toISOString().slice(0, 7)

if (process.argv[1]?.endsWith('inflacion.mjs')) {
  const antes = existsSync('inflacion.json') ? JSON.parse(readFileSync('inflacion.json', 'utf8')).indices : {}
  let indices
  try {
    const r = await fetch(DIRECCION, { signal: AbortSignal.timeout(60_000) })
    if (!r.ok) throw new Error(`El INDEC respondió ${r.status}`)
    indices = leer(await r.text(), antes)
  } catch (e) {
    // Una falla suelta solo queda anotada. Si el dato ya está viejo, la tarea falla y GitHub manda un correo.
    console.log(`::warning::Inflación sin actualizar: ${e.message}`)
    process.exit(atrasado(Object.keys(antes).at(-1) ?? '2016-12', new Date()) ? 1 : 0)
  }
  writeFileSync('inflacion.json', JSON.stringify({ fuente: 'INDEC, IPC nacional, nivel general, base diciembre de 2016', indices }).replaceAll(',"2', ',\n"2') + '\n')
  console.log(`Inflación hasta ${Object.keys(indices).at(-1)}`)
}
