// Cómo se llama cada código. Los que no están se muestran solo con el código.
const lista = (texto) => Object.fromEntries(texto.trim().split('\n').map((l) => l.trim().split(/ (.*)/).slice(0, 2)))

export const nombres = lista(`
A3 A3 Mercados
AGRO Agrometal
ALUA Aluar
AUSO Autopistas del Sol
BBAR BBVA Argentina
BHIP Banco Hipotecario
BMA Banco Macro
BOLT Boldt
BPAT Banco Patagonia
BYMA Bolsas y Mercados Argentinos
CADO Carlos Casado
CAPX Capex
CARC Carboclor
CECO2 Endesa Costanera
CELU Celulosa Argentina
CEPU Central Puerto
CGPA2 Camuzzi Gas Pampeana
COME Sociedad Comercial del Plata
CRES Cresud
CTIO Consultatio
CVH Cablevisión Holding
DGCU2 Distribuidora de Gas Cuyana
DOME Domec
ECOG Ecogas
EDN Edenor
FERR Ferrum
FIPL Fiplasto
GAMI Gami
GARO Garovaglio y Zorraquín
GBAN Naturgy BAN
GCDI GCDI
GCLA Grupo Clarín
GGAL Grupo Galicia
GRIM Grimoldi
HARG Holcim Argentina
HAVA Havanna
INTR Introductora
INVJ Inversora Juramento
IRSA IRSA
LEDE Ledesma
LOMA Loma Negra
LONG Longvie
METR MetroGAS
MIRG Mirgor
MOLA Molinos Agro
MOLI Molinos Río de la Plata
MORI Morixe
OEST Autopistas del Oeste
PAMP Pampa Energía
PATA La Anónima
POLL Polledo
RICH Laboratorios Richmond
RIGO Rigolleau
ROSE Instituto Rosenbusch
SAMI San Miguel
SEMI Molinos Semino
SUPV Grupo Supervielle
TECO2 Telecom Argentina
TGNO4 Transportadora de Gas del Norte
TGSU2 Transportadora de Gas del Sur
TRAN Transener
TXAR Ternium Argentina
VALO Grupo Financiero Valores
YPFD YPF

AAL American Airlines
AAP Advance Auto Parts
AAPL Apple
ABBV AbbVie
ABEV Ambev
ABEV3 Ambev
ABNB Airbnb
ABT Abbott
ACN Accenture
ACWI ETF Mundo (ACWI)
ADBE Adobe
ADGO Adecoagro
ADI Analog Devices
ADP ADP
AEG Aegon
AEM Agnico Eagle
AI C3.ai
AIG AIG
AKO.B Embotelladora Andina
ALAB Astera Labs
AMAT Applied Materials
AMD AMD
AMGN Amgen
AMX América Móvil
AMZN Amazon
ANET Arista Networks
ANF Abercrombie & Fitch
ARCO Arcos Dorados
ARKK ETF ARK Innovation
ARM Arm
ASML ASML
ASR Aeropuertos del Sureste
ASTS AST SpaceMobile
AVGO Broadcom
AVY Avery Dennison
AXP American Express
AZN AstraZeneca
B Barrick
B3SA3 B3
BA Boeing
BA.C Bank of America
BABA Alibaba
BAK Braskem
BAYN Bayer
BB BlackBerry
BBAS3 Banco do Brasil
BBAX ETF Asia Pacífico sin Japón
BBCA ETF Canadá
BBD Bradesco
BBDC3 Bradesco
BBV BBVA
BCS Barclays
BHP BHP
BIDU Baidu
BIIB Biogen
BIOX Bioceres
BKNG Booking
BKR Baker Hughes
BMNR BitMine
BMY Bristol Myers Squibb
BNG Bunge
BNY BNY Mellon
BP BP
BPA11 BTG Pactual
BRKB Berkshire Hathaway
BSBR Santander Brasil
BX Blackstone
C Citigroup
CAAP Corporación América Airports
CAH Cardinal Health
CAR Avis
CAT Caterpillar
CCJ Cameco
CCL Carnival
CDE Coeur Mining
CEG Constellation Energy
CIBR ETF Ciberseguridad
CL Colgate-Palmolive
CLS Celestica
COIN Coinbase
COP ConocoPhillips
COPX ETF Mineras de cobre
CORN ETF Maíz
COST Costco
CQQQ ETF Tecnología de China
CRM Salesforce
CRWD CrowdStrike
CRWV CoreWeave
CSCO Cisco
CSNA3 CSN
CVS CVS Health
CVX Chevron
CX Cemex
DAL Delta Air Lines
DBA ETF Agro
DBB ETF Metales industriales
DD DuPont
DE John Deere
DECK Deckers
DELL Dell
DEO Diageo
DHR Danaher
DIA ETF Dow Jones
DISN Disney
DOCU DocuSign
DOW Dow
E Eni
EBAY eBay
ECL Ecolab
EEM ETF Mercados emergentes
EFA ETF Países desarrollados
EFX Equifax
ELPC Copel
EMBJ Embraer
EQNR Equinor
EQTL3 Equatorial
ERIC Ericsson
ESGU ETF Estados Unidos sustentable
ETHA ETF Ethereum
ETSY Etsy
EWJ ETF Japón
EWY ETF Corea del Sur
EWZ ETF Brasil
F Ford
FCX Freeport-McMoRan
FDX FedEx
FISV Fiserv
FMX FEMSA
FSLR First Solar
FXI ETF China
GDX ETF Mineras de oro
GE GE Aerospace
GEV GE Vernova
GFI Gold Fields
GGB Gerdau
GILD Gilead
GLD ETF Oro
GLNG Golar LNG
GLOB Globant
GLW Corning
GM General Motors
GOOGL Alphabet (Google)
GPRK GeoPark
GRMN Garmin
GS Goldman Sachs
GSG ETF Materias primas
GSK GSK
GT Goodyear
HAL Halliburton
HAPV3 Hapvida
HD Home Depot
HDB HDFC Bank
HIMS Hims & Hers
HL Hecla Mining
HMC Honda
HMY Harmony Gold
HOG Harley-Davidson
HON Honeywell
HOOD Robinhood
HPQ HP
HSBC HSBC
HSY Hershey
HUT Hut 8
HWM Howmet Aerospace
IBB ETF Biotecnología
IBIT ETF Bitcoin
IBKR Interactive Brokers
IBM IBM
IBN ICICI Bank
ICLN ETF Energía limpia
IEMG ETF Mercados emergentes (IEMG)
IEUR ETF Europa
IFF International Flavors & Fragrances
IGPT ETF Inteligencia artificial
IJH ETF Empresas medianas de EE. UU.
ILF ETF Latinoamérica
ILIT ETF Litio
INDA ETF India
INFY Infosys
ING ING
INTC Intel
IP International Paper
IREN IREN
ISRG Intuitive Surgical
ITA ETF Defensa
ITUB Itaú
ITUB3 Itaú
IVE ETF S&P 500 Valor
IVV ETF S&P 500 (IVV)
IVW ETF S&P 500 Crecimiento
IWM ETF Russell 2000
JCI Johnson Controls
JD JD.com
JMIA Jumia
JMOM ETF Momentum de EE. UU.
JNJ Johnson & Johnson
JOYY JOYY
JPM JPMorgan
KB KB Financial
KEP Korea Electric Power
KGC Kinross Gold
KLAC KLA
KMB Kimberly-Clark
KO Coca-Cola
KOFM Coca-Cola FEMSA
LAC Lithium Americas
LAR Lithium Argentina
LIN Linde
LLY Eli Lilly
LMT Lockheed Martin
LND BrasilAgro
LRCX Lam Research
LREN3 Lojas Renner
LVS Las Vegas Sands
LYG Lloyds
MA Mastercard
MCD McDonald's
MDLZ Mondelez
MDT Medtronic
MELI Mercado Libre
META Meta (Facebook)
MFG Mizuho
MGLU3 Magazine Luiza
MMM 3M
MO Altria
MOS Mosaic
MP MP Materials
MRK Merck
MRNA Moderna
MRSH Marsh
MRVL Marvell
MS Morgan Stanley
MSFT Microsoft
MSI Motorola Solutions
MSTR Strategy (MicroStrategy)
MU Micron
MUFG Mitsubishi UFJ
MUX McEwen
NATU3 Natura
NBIS Nebius
NEE NextEra Energy
NEM Newmont
NFLX Netflix
NG NovaGold
NGG National Grid
NIO NIO
NKE Nike
NMR Nomura
NOKA Nokia
NOW ServiceNow
NTES NetEase
NTRA Natera
NU Nubank
NUE Nucor
NVDA Nvidia
NVO Novo Nordisk
NVS Novartis
NXE NexGen Energy
O Realty Income
OKLO Oklo
ONDS Ondas
ORCL Oracle
ORLY O'Reilly
OXY Occidental Petroleum
PAAS Pan American Silver
PAC Aeropuertos del Pacífico
PAGS PagSeguro
PANW Palo Alto Networks
PATH UiPath
PBI Pitney Bowes
PBR Petrobras
PCAR Paccar
PDD PDD (Temu)
PEP PepsiCo
PETR3 Petrobras
PFE Pfizer
PG Procter & Gamble
PHG Philips
PINS Pinterest
PKS POSCO
PLD Prologis
PLTR Palantir
PM Philip Morris
PRIO3 PRIO
PSQ ETF Nasdaq inverso
PSX Phillips 66
PYPL PayPal
QCOM Qualcomm
QLD ETF Nasdaq doble
QQQ ETF Nasdaq 100
RACE Ferrari
RBLX Roblox
RDOR3 Rede D'Or
REMX ETF Tierras raras
RENT3 Localiza
RGTI Rigetti
RIO Rio Tinto
RIOT Riot Platforms
RKLB Rocket Lab
ROST Ross Stores
RSP ETF S&P 500 en partes iguales
RTX RTX
SAN Santander
SAP SAP
SATL Satellogic
SBS Sabesp
SBSP3 Sabesp
SBUX Starbucks
SCCO Southern Copper
SCHW Charles Schwab
SE Sea
SH ETF S&P 500 inverso
SHEL Shell
SHOP Shopify
SHW Sherwin-Williams
SID CSN
SLB SLB
SLV ETF Plata
SMH ETF Semiconductores
SNA Snap-on
SNAP Snapchat
SKHY SK Hynix
SPCX SpaceX
SNDK Sandisk
SNOW Snowflake
SONY Sony
SOYB ETF Soja
SPCE Virgin Galactic
SPGI S&P Global
SPHQ ETF S&P 500 Calidad
SPOT Spotify
SPXL ETF S&P 500 triple
SPY ETF S&P 500
SSO ETF S&P 500 doble
STLA Stellantis
STNE StoneCo
SUZ Suzano
SUZB3 Suzano
SWKS Skyworks
SYY Sysco
T AT&T
TCOM Trip.com
TEAM Atlassian
TEM Tempus AI
TGT Target
TIMB TIM Brasil
TIMS3 TIM Brasil
TJX TJX
TLN Talen Energy
TM Toyota
TMO Thermo Fisher
TMUS T-Mobile
TQQQ ETF Nasdaq triple
TRIP Tripadvisor
TRVV Travelers
TSLA Tesla
TSM TSMC
TTE TotalEnergies
TV Televisa
TWLO Twilio
TXN Texas Instruments
TXR Ternium
UAL United Airlines
UBER Uber
UGP Ultrapar
UL Unilever
UNH UnitedHealth
UNP Union Pacific
UPST Upstart
URA ETF Uranio
URBN Urban Outfitters
USB U.S. Bancorp
USO ETF Petróleo
V Visa
VALE Vale
VALE3 Vale
VEA ETF Países desarrollados (VEA)
VIG ETF Dividendos crecientes
VIST Vista Energy
VIV Telefônica Brasil
VIVT3 Telefônica Brasil
VOD Vodafone
VRSN Verisign
VRTX Vertex
VST Vistra
VXX ETF Volatilidad
VZ Verizon
WDC Western Digital
WEAT ETF Trigo
WEGE3 WEG
WELL Welltower
WFC Wells Fargo
WMT Walmart
XLB ETF Materiales
XLC ETF Comunicaciones
XLE ETF Energía
XLF ETF Bancos y finanzas
XLI ETF Industria
XLK ETF Tecnología
XLP ETF Consumo básico
XLRE ETF Inmobiliario
XLU ETF Servicios públicos
XLV ETF Salud
XLY ETF Consumo
XME ETF Minería y metales
XOM ExxonMobil
XP XP
XPEV XPeng
XROX Xerox
XYZ Block
YELP Yelp
ZM Zoom
`.replace(/\n\n/g, '\n'))
