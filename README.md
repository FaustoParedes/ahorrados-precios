# Precios de Ahorrados

Los dos últimos cierres de acciones, CEDEARs, bonos, letras y obligaciones negociables de Argentina, en `precios.json`.
Una tarea los busca en [data912](https://data912.com) de lunes a viernes después del cierre y los lee la app Ahorrados.

Son datos de referencia, sin garantía. Acá no hay datos de usuarios.

Cada precio va por unidad: `[tipo, moneda, nombre, último, su fecha, anterior, su fecha]`.

## Cripto

`cripto.json` tiene los dos últimos cierres diarios de las criptomonedas más usadas, con la misma forma y el código seguido de la moneda (`BTC.USD`, `BTC.ARS`).
Salen de los [datos públicos de Binance](https://developers.binance.com/docs/binance-spot-api-docs/faqs/market_data_only). El precio en dólares es en USDT, y el de pesos usa el par USDT/ARS del mismo día.

## Inflación

`inflacion.json` tiene el índice de precios al consumidor nacional, nivel general, mes por mes (base diciembre de 2016 = 100).
Fuente: [INDEC](https://www.indec.gob.ar), con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). La misma tarea lo busca con cada actualización.
