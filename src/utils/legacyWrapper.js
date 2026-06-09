// Wrapper sementara untuk menjaga agar legacy_index.js dapat diakses sampai sepenuhnya direfactor
const legacyLogic = require('../handlers/legacy_index_backup')
module.exports = { legacyLogic }
