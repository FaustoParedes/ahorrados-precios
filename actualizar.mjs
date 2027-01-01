// Busca los cierres del día en data912 y guarda, de cada código, los dos últimos.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { nombres } from './nombres.mjs'

export const PANELES = { arg_stocks: 'accion', arg_cedears: 'cedear', arg_bonds: 'bono', arg_corp: 'on', arg_notes: 'letra' }
const CADA_100 = ['bono', 'on', 'letra'] // cotizan cada 100 unidades
const DIA = 86_400_000

const sirve = ({ symbol, c, v }) => typeof symbol === 'string' && /^[A-Z0-9.]{1,12}$/.test(symbol) && typeof c === 'number' && c > 0 && c <= 1e10 && typeof v === 'number' && v > 0

// Las versiones en dólares terminan en D, y las que se cobran afuera en C. Estas no se llaman igual que la de pesos.
const EXCEPCIONES = { ALA: 'ALAB', BBDC: 'BBDC3', GOGL: 'GOOGL', NAT3: 'NATU3', PETR: 'PETR3', VAL3: 'VALE3', TECO: 'TECO2', TGN4: 'TGNO4', TGSU: 'TGSU2' }

// Muchos códigos en pesos también terminan en C o en D (AMD, YPFD, BAC de Boeing es en dólares): se distinguen por el precio.
export function variante(codigo, precio, tipo, precios) {
  const [, raiz, letra] = /^(.+?)\.?([CD])$/.exec(codigo) ?? []
  if (!raiz) return { moneda: 'ARS' }
  const base = Object.hasOwn(EXCEPCIONES, raiz) ? EXCEPCIONES[raiz] : raiz
  // Sin la de pesos para comparar, solo se acepta si se sabe qué es
  if (!CADA_100.includes(tipo) && !precios.has(base)) return Object.hasOwn(nombres, codigo) ? { moneda: 'ARS' } : null
  const esDolar = CADA_100.includes(tipo) ? precio < 1000 : precio < precios.get(base) / 20
  return !esDolar ? { moneda: 'ARS' } : letra === 'D' ? { moneda: 'USD', base } : null // la C es la misma inversión que la D
}

// Cada precio, por unidad: [tipo, moneda, nombre, último, su fecha, anterior, su fecha].
export function juntar(antes, consulta, fecha) {
  const precios = {}
  // Lo que hoy no vino conserva su último precio, con su fecha, hasta un año.
  for (const [codigo, p] of Object.entries(antes)) if (Date.parse(fecha) - Date.parse(p[4]) < 366 * DIA) precios[codigo] = p
  for (const [panel, tipo] of Object.entries(PANELES)) {
    const enPanel = new Map(consulta[panel].map((f) => [f.symbol, f.c]))
    for (const { symbol: codigo, c, v } of consulta[panel]) {
      // Sin operaciones no hubo cierre: el precio que viene es de otro día.
      if (!sirve({ symbol: codigo, c, v })) continue
      const es = variante(codigo, c, tipo, enPanel)
      if (!es) continue
      const precio = Number((CADA_100.includes(tipo) ? c / 100 : c).toPrecision(12))
      const [, , , ultimo, dia, anterior, diaAnterior] = Object.hasOwn(precios, codigo) ? precios[codigo] : []
      // Un salto así suele ser un error. Si es de verdad, como cuando una acción se divide, se acepta a los cinco días.
      if (dia && (precio > ultimo * 4 || precio < ultimo / 4) && Date.parse(fecha) - Date.parse(dia) < 5 * DIA) {
        console.log(`Salteado ${codigo}: de ${ultimo} a ${precio}`)
        continue
      }
      // Si se corre dos veces el mismo día, se corrige el último sin perder el anterior.
      const previo = dia === fecha ? [anterior, diaAnterior] : [ultimo, dia]
      const nombre = Object.hasOwn(nombres, es.base ?? codigo) ? nombres[es.base ?? codigo] : ''
      precios[codigo] = [tipo, es.moneda, nombre, precio, fecha, ...(previo[1] ? previo : [])]
    }
  }
  return Object.fromEntries(Object.entries(precios).sort(([a], [b]) => (a < b ? -1 : 1)))
}

// data912 no dice de qué día es cada precio. En un feriado repite el día anterior: mismo precio y mismas operaciones.
export function hayCierreNuevo(huellaAntes, huella) {
  const codigos = Object.keys(huella)
  const iguales = codigos.filter((c) => huellaAntes[c] === huella[c]).length
  return codigos.length > 0 && iguales / codigos.length < 0.9
}
export const huellaDe = (consulta) => Object.fromEntries(Object.values(consulta).flat().filter(sirve).map((f) => [f.symbol, `${f.c} ${f.v}`]))

// El mercado cierra a las 17 y abre a las 10:30. GitHub puede arrancar horas tarde, así que de madrugada vale para el día anterior.
export function diaDeCierre(ahora) {
  const local = (d) => d.toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' }).split(' ')
  const hora = local(ahora)[1], [fecha] = local(new Date(ahora - (hora < '10:00' ? DIA : 0)))
  return (hora >= '17:30' || hora < '10:00') && ![0, 6].includes(new Date(`${fecha}T12:00Z`).getUTCDay()) ? fecha : ''
}

async function consultar(panel) {
  const r = await fetch(`https://data912.com/live/${panel}`, { signal: AbortSignal.timeout(30_000) })
  const filas = r.ok ? await r.json() : null
  if (!Array.isArray(filas) || filas.length < 5) throw new Error(`${panel}: respondió ${r.status} con ${filas?.length ?? 0} filas`)
  return filas
}

if (process.argv[1]?.endsWith('actualizar.mjs')) {
  const fecha = diaDeCierre(new Date())
  const leer = (archivo) => (existsSync(archivo) ? JSON.parse(readFileSync(archivo, 'utf8')) : {})
  if (!fecha) console.log('A esta hora no hay un cierre nuevo.')
  else {
    const consulta = {}
    for (const panel of Object.keys(PANELES)) consulta[panel] = await consultar(panel)
    const huella = huellaDe(consulta)
    if (!hayCierreNuevo(leer('huella.json'), huella)) console.log('Son los mismos precios que la vez anterior: hoy no hubo mercado o ya estaban.')
    else {
      const precios = juntar(leer('precios.json').precios ?? {}, consulta, fecha)
      writeFileSync('precios.json', JSON.stringify({ fecha, precios }).replaceAll('],"', '],\n"') + '\n')
      writeFileSync('huella.json', JSON.stringify(huella) + '\n')
      console.log(`${fecha}: ${Object.keys(precios).length} códigos`)
    }
  }
}
