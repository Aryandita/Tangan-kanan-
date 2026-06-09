const { startBot } = require('./src/connection')
const handleMessage = require('./src/handlers/message')

async function init() {
  const sock = await startBot()

  sock.ev.on('messages.upsert', async (m) => {
    if (m.type === 'notify') {
      await handleMessage(sock, m)
    }
  })
}

init()
