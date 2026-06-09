const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeInMemoryStore,
  makeCacheableSignalKeyStore
} = require('@whiskeysockets/baileys')
const pino = require('pino')
const { Boom } = require('@hapi/boom')

const logger = pino({ level: 'silent' })
const store = false // makeInMemoryStore
if(store) store.readFromFile('./baileys_store_multi.json')
setInterval(() => {
  if(store) store.writeToFile('./baileys_store_multi.json')
}, 10_000)

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys')
  const { version, isLatest } = await fetchLatestBaileysVersion()
  console.log(`Using wa version v${version.join('.')}, isLatest: ${isLatest}`)

  const sock = makeWASocket({
    version,
    logger,
    printQRInTerminal: true,
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, logger)
    },
    generateHighQualityLinkPreview: true
  })

  if(store) store.bind(sock.ev)

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update
    if (connection === 'close') {
      const shouldReconnect =
        (lastDisconnect.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut
      console.log(
        'Connection closed due to ',
        lastDisconnect.error,
        ', reconnecting ',
        shouldReconnect
      )
      if (shouldReconnect) {
        startBot()
      }
    } else if (connection === 'open') {
      console.log('Opened connection')
    }
  })

  return sock
}

module.exports = { startBot, store }
