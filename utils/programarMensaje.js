// utils/programarMensaje.js
const cron = require('node-cron');
const { EmbedBuilder } = require('discord.js');

// ========= ACTIVIDADES (tus canales e imágenes) =========
const ACTIVIDADES = [
  {
    titulo: '🚌 Bus Interurbano (Ruta B)',
    descripcion: 'Deberás tomar una ruta de transporte y llevar a los ciudadanos a sus destinos.',
    puntos: 10,
    color: 0x111111,
    img: 'https://cdn.discordapp.com/attachments/998779064666038292/1407426126556565585/image.png?ex=68a60f39&is=68a4bdb9&hm=521585b74020529fbb7d8ce293d204814d16679029af73e3dfd7ca69f244ba52&', 
    channelId: '1400715592675098687',
    slotsUTC: [8], // 08–09 UTC
  },
  {
    titulo: '🚌 Bus Urbano (Ruta A)',
    descripcion: 'Deberás tomar una ruta de transporte y llevar a los ciudadanos a sus destinos.',
    puntos: 9,
    color: 0x111111,
    img: 'https://media.discordapp.net/attachments/998779064666038292/1407426360359522427/image.png?ex=68a60f71&is=68a4bdf1&hm=a8931352fb7c45b4d8f914b67b2fce2f179d8386cfb29f5374dff5a21bfa2404&=&format=webp&quality=lossless', 
    channelId: '1400715592675098686',
    slotsUTC: [0], // 00–01 UTC
  },
  {
    titulo: '🚕 Servicio de Taxi',
    descripcion: 'Toma una ruta de transporte y lleva a los ciudadanos a sus destinos.',
    puntos: 5,
    color: 0x7a1532,
    img: 'https://cdn.discordapp.com/attachments/998779064666038292/1407426718209282149/image.png?ex=68a60fc6&is=68a4be46&hm=972aa7a5ff393d2235274d2312e8aad3eb3c4b2819bbc776e20d313e7a6edb77&', 
    channelId: '1400715592675098689',
    slotsUTC: [2, 5, 11, 14, 19, 21],
  },
  {
    titulo: '🚌 Bus Interurbano (Ruta D)',
    descripcion: 'Deberás tomar una ruta de transporte y llevar a los ciudadanos a sus destinos.',
    puntos: 10,
    color: 0x7a1532,
    img: 'https://cdn.discordapp.com/attachments/998779064666038292/1407427105234489436/image.png?ex=68a61022&is=68a4bea2&hm=bc61853e80ffdd810f2be1c59b90baac4d7b739f819ff8cc6b5229f0ed4b8ce2&', 
    channelId: '1400715592675098688',
    slotsUTC: [18],
  },
  {
    titulo: '📦 Servicio de Mudanza',
    descripcion: 'Te han llamado para realizar un servicio de mudanza; lleva gente que pueda cargar peso.',
    puntos: 5,
    color: 0x7a1532,
    img: 'https://cdn.discordapp.com/attachments/998779064666038292/1407426479977005056/image.png?ex=68a60f8d&is=68a4be0d&hm=45292dcf2b5d9213652f012af013e4d07d6782a1508934f3c25a648632ca5e02&',
    channelId: '1400715592675098690',
    slotsUTC: [3, 7, 16, 20, 22],
  },
  {
    titulo: '⭐ Traslado de cliente VIP',
    descripcion: 'Un cliente importante ha solicitado un traslado. Usa el coche más lujoso de tu empresa.',
    puntos: 4,
    color: 0x7a1532,
    img: 'https://cdn.discordapp.com/attachments/998779064666038292/1407426893078069359/image.png?ex=68a60ff0&is=68a4be70&hm=1f617eb53362393684e4e86130e11206f09c7f46583871b3e1f3efbb05f55e3b&', 
    channelId: '1400715592675098691',
    slotsUTC: [1, 12, 17, 22],
  },
];

// ========= helpers =========
const pad = (n) => String(n).padStart(2, '0');
const slotLabelUTC = (h) => `${pad(h)}–${pad((h + 1) % 24)} (UTC)`;

// ========= embed (sin botón y sin hora local) =========
function buildEmbed(actividad, startHourUTC) {
  const embed = new EmbedBuilder()
    .setColor(actividad.color ?? 0x2f3136)
    .setTitle(actividad.titulo)
    .setDescription(`> ${actividad.descripcion}`)
    .addFields(
      { name: '🕒 Horario', value: slotLabelUTC(startHourUTC), inline: false },
      { name: '🏆 Puntos diarios', value: String(actividad.puntos), inline: true }
    )
    .setFooter({ text: 'Recordatorio automático (UTC+0)' })
    .setTimestamp();

  if (actividad.img) embed.setImage(actividad.img);
  return embed;
}

async function sendReminder(client, actividad, startHourUTC) {
  try {
    const channel = client.channels.cache.get(actividad.channelId);
    if (!channel) return console.error('Canal no encontrado:', actividad.channelId);

    const embed = buildEmbed(actividad, startHourUTC);
    const rolMencion = '<@&1400715592134037520>'; // mención solicitada

    await channel.send({
      content: `${rolMencion} 🚨 Nuevo turno disponible`,
      embeds: [embed],
    });
  } catch (e) {
    console.error('Error enviando recordatorio:', e);
  }
}

// ========= programación diaria en UTC =========
module.exports = (client) => {
  // cron diarios
  for (const actividad of ACTIVIDADES) {
    for (const h of actividad.slotsUTC) {
      const expr = `0 0 ${h} * * *`; // HH:00:00 todos los días
      cron.schedule(expr, () => sendReminder(client, actividad, h), { timezone: 'UTC' });
    }
  }

  console.log(
    '[programarMensaje] Recordatorios diarios cargados (UTC):',
    ACTIVIDADES.map(a => `${a.titulo}: [${a.slotsUTC.join(', ')}]`).join(' | ')
  );
};
