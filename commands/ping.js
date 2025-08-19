module.exports = {
  name: 'ping',
  description: 'Responde con la latencia del bot',
  async execute(message) {               // ← sin "client" aquí
    try {
      const sent = await message.reply('🏓 Calculando ping...');
      const msgPing = sent.createdTimestamp - message.createdTimestamp;
      const apiPing = Math.round(message.client.ws.ping ?? 0); // ← usa message.client

      await sent.edit(
        `🏓 Pong!\n` +
        `📡 Latencia del bot: **${msgPing}ms**\n` +
        `⏱️ Latencia API: **${apiPing}ms**`
      );
    } catch (err) {
      console.error('Error en comando ping:', err);
      try { await message.reply('❌ Ocurrió un error calculando el ping.'); } catch {}
    }
  },
};
