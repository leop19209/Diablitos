module.exports = {
  name: 'test',
  description: 'Envía un mensaje de prueba de actividades',
  execute(message, client) {
    // ejemplo: primer slot de la actividad VIP
    const actividad = client.actividades?.[5] || null;
    if (!actividad) return message.reply('No encontré la actividad.');

    const startHour = actividad.slotsUTC[0];
    const { sendReminder } = require('../utils/programarMensaje');

    sendReminder(client, actividad, startHour);
    message.reply('✅ Se mandó un mensaje de prueba.');
  },
};
