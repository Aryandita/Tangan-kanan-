const config = require('../config')
const fs = require('fs')

// Karena `legacy_index.js` dirancang untuk di-run secara mandiri di old Baileys (dengan connection client global),
// Melakukan load langsung semua logic >8000 baris akan memunculkan error API Multi-Device.
// Untuk menjaga kodingan asli tidak hilang dan bisa diadaptasi secara inkremental,
// Kita load framework handler baru sementara menyediakan tempat untuk legacy logic.

module.exports = async (sock, m) => {
  try {
    if (!m.messages || m.messages.length === 0) return
    const msg = m.messages[0]

    if (!msg.message) return
    if (msg.key && msg.key.remoteJid === 'status@broadcast') return
    if (msg.key.fromMe && !config.selfMode) return

    const type = Object.keys(msg.message)[0]
    const body = (type === 'conversation') ? msg.message.conversation :
                 (type === 'extendedTextMessage') ? msg.message.extendedTextMessage.text :
                 (type === 'imageMessage' && msg.message.imageMessage.caption) ? msg.message.imageMessage.caption :
                 (type === 'videoMessage' && msg.message.videoMessage.caption) ? msg.message.videoMessage.caption : ''

    if (!body.startsWith(config.prefix)) return

    const command = body.slice(config.prefix.length).trim().split(/ +/).shift().toLowerCase()
    const args = body.trim().split(/ +/).slice(1)
    const sender = msg.key.participant || msg.key.remoteJid

    console.log(`[COMMAND] ${command} from ${sender}`)

    // ==========================================
    // MODULE COMMANDS (FITUR BARU / HASIL MIGRASI)
    // ==========================================
    if (command === 'ping') {
        await sock.sendMessage(msg.key.remoteJid, { text: 'Pong!' }, { quoted: msg })
        return
    }

    if (command === 'menu' || command === 'help') {
        await sock.sendMessage(msg.key.remoteJid, { text: `Bot ${config.botName} is online.\nPrefix: ${config.prefix}\nOwner: ${config.ownerName}` }, { quoted: msg })
        return
    }

    // ==========================================
    // LEGACY COMMANDS PLACEHOLDER
    // ==========================================
    // Catatan: fitur-fitur dari `legacy_index.js` secara bertahap harus dipindahkan kemari,
    // dengan menyesuaikan pemanggilan API Socket yang baru dari `@whiskeysockets/baileys`.

  } catch (err) {
    console.error('Error handling message:', err)
  }
}
