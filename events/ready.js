const programarMensaje = require('../utils/programarMensaje');

module.exports = {
  name: 'ready',
  once: true,
  execute(client) {
    console.log(`✅ Bot iniciado como ${client.user.tag}`);
    programarMensaje(client); // ← carga todos los cron-jobs
  },
};
