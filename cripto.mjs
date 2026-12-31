// Busca en Binance los dos últimos cierres de cada cripto, en dólares y en pesos.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const MONEDAS = {
  BTC: 'Bitcoin', ETH: 'Ethereum', USDT: 'Tether', USDC: 'USD Coin', BNB: 'BNB', SOL: 'Solana', XRP: 'XRP', ADA: 'Cardano', DOGE: 'Dogecoin',
  TRX: 'Tron', AVAX: 'Avalanche', DOT: 'Polkadot', LINK: 'Chainlink', LTC: 'Litecoin', BCH: 'Bitcoin Cash', POL: 'Polygon', UNI: 'Uniswap', AAVE: 'Aave', SHIB: 'Shiba Inu',
  PEPE: 'Pepe', XLM: 'Stellar', ATOM: 'Cosmos', NEAR: 'Near', SUI: 'Sui', HBAR: 'Hedera', ALGO: 'Algorand', ARB: 'Arbitrum', OP: 'Optimism',
  ICP: 'Internet Computer', FIL: 'Filecoin', APT: 'Aptos', WLD: 'Worldcoin', PAXG: 'Pax Gold', XAUT: 'Tether Gold',
  ZEC: 'Zcash', HYPE: 'Hyperliquid', TAO: 'Bittensor', ENA: 'Ethena', ONDO: 'Ondo', INJ: 'Injective',
}
const DIA = 86_400_000

// Los días ya cerrados, del más nuevo al más viejo: [[fecha, cierre], ...]. El día de Binance termina a las 21 de Argentina.
export function cierres(velas, ahora) {
  if (!Array.isArray(velas)) throw new Error('respondió otra cosa')
  const dias = velas.filter((v) => v[6] < ahora && Number(v[4]) > 0 && Number(v[4]) <= 1e10 && Number(v[5]) > 0)
    .map((v) => [new Date(v[0]).toISOString().slice(0, 10), Number(v[4])]).reverse()
  if (!dias.length || ahora - Date.parse(dias[0][0]) > 4 * DIA) throw new Error('sin cierres nuevos') // dejó de operar
  if (dias[1] && (dias[0][1] > dias[1][1] * 10 || dias[0][1] < dias[1][1] / 10)) throw new Error(`de ${dias[1][1]} a ${dias[0][1]}`)
  return dias
}

// Con la forma de precios.json: [tipo, moneda, nombre, último, su fecha, anterior, su fecha]. El código lleva la moneda, para que no coincida con el de un CEDEAR.
export function armar(porMoneda, enPesos) {
  const precios = {}, pesos = new Map(enPesos)
  const poner = (codigo, moneda, dias) => {
    if (dias.length) precios[`${codigo}.${moneda}`] = ['cripto', moneda, MONEDAS[codigo], ...dias.slice(0, 2).flatMap(([fecha, precio]) => [Number(precio.toPrecision(12)), fecha])]
  }
  for (const [codigo, dias] of Object.entries(porMoneda)) {
    poner(codigo, 'USD', dias)
    poner(codigo, 'ARS', dias.filter(([fecha]) => pesos.has(fecha)).map(([fecha, precio]) => [fecha, precio * pesos.get(fecha)]))
  }
  return precios
}

async function buscar(par, ahora) {
  const r = await fetch(`https://data-api.binance.vision/api/v3/klines?symbol=${par}&interval=1d&limit=4`, { signal: AbortSignal.timeout(20_000) })
  if (!r.ok) throw new Error(`respondió ${r.status}`)
  return cierres(await r.json(), ahora)
}

if (process.argv[1]?.endsWith('cripto.mjs')) {
  const ahora = Date.now()
  const [enPesos, bitcoin] = await Promise.all([buscar('USDTARS', ahora), buscar('BTCUSDT', ahora)]) // sin estos dos no se publica nada
  const porMoneda = {}
  for (const codigo of Object.keys(MONEDAS)) {
    try {
      // El dólar de estos precios es el USDT, así que uno vale uno.
      porMoneda[codigo] = codigo === 'BTC' ? bitcoin : codigo === 'USDT' ? bitcoin.map(([fecha]) => [fecha, 1]) : await buscar(`${codigo}USDT`, ahora)
    } catch (e) { console.log(`::warning::${codigo}: ${e.message}`) }
  }
  // Si una falla hoy, conserva su último precio con su fecha, hasta un año.
  const antes = existsSync('cripto.json') ? JSON.parse(readFileSync('cripto.json', 'utf8')).precios : {}
  const precios = armar(porMoneda, enPesos)
  for (const [codigo, p] of Object.entries(antes)) if (!Object.hasOwn(precios, codigo) && ahora - Date.parse(p[4]) < 366 * DIA) precios[codigo] = p
  writeFileSync('cripto.json', JSON.stringify({ fecha: bitcoin[0][0], precios }).replaceAll('],"', '],\n"') + '\n')
  console.log(`${bitcoin[0][0]}: ${Object.keys(porMoneda).length} cripto`)
}
