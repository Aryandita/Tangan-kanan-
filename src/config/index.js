require('dotenv').config()
require('../../settings') // Memuat pengaturan global lama dari settings.js

module.exports = {
  apiKeys: {
    zeeone: process.env.ZEEONE_API_KEY || global.APIKeys['https://api.zeeoneofc.xyz'] || 'your key'
  },
  ownerNumbers: [
    `${process.env.OWNER_NUMBER || global.ownerNumberr}@s.whatsapp.net`,
    `${process.env.OWNER_NUMBER_2 || '918156874290'}@s.whatsapp.net`
  ],
  ownerName: process.env.OWNER_NAME || global.ownername || 'ᴹᴿ᭄ ZeeoneOfcོ ×፝֟͜×',
  botName: process.env.BOT_NAME || global.botname || 'Alphabot',
  prefix: process.env.PREFIX || global.prefix || '.',
  language: process.env.LANGUAGE || global.language || 'ind',
  selfMode: typeof process.env.SELF_MODE !== 'undefined' ? process.env.SELF_MODE === 'true' : global.self_mode || false,
  autoBio: global.autobio || true,
  msgConnected: global.msg_connected || false,
  userRegister: global.user_register || false,
  antiDelete: global.anti_delete || false,
  antiCall: global.anticall || false,
  autoWelcomeMsg: global.auto_welcome_msg || true,
  autoLeaveMsg: global.auto_leave_msg || true,

  // URL Gambar / Asset
  images: {
    allmenu: global.allmenu,
    downloadcmd: global.downloadcmd,
    groupcmd: global.groupcmd,
    convertcmd: global.convertcmd,
    funcmd: global.funcmd,
    makercmd: global.makercmd,
    othercmd: global.othercmd,
    ownercmd: global.ownercmd,
    storagecmd: global.storagecmd,
    tagcmd: global.tagcmd,
    upcmd: global.upcmd,
    cecancmd: global.cecancmd,
    telegramcmd: global.telegramcmd,
    nsfwcmd: global.nsfwcmd,
    asupancmd: global.asupancmd,
    imageeffectcmd: global.imageeffectcmd,
    cogancmd: global.cogancmd,
    quotescmd: global.quotescmd,
    animecmd: global.animecmd,
    textprocmd: global.textprocmd,
    photooxycmd: global.photooxycmd,
    soundcmd: global.soundcmd,
    kerangcmd: global.kerangcmd,
    primboncmd: global.primboncmd,
    islamiccmd: global.islamiccmd,
    ephoto360cmd: global.ephoto360cmd,
    logocmd: global.logocmd
  }
}
