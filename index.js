const { Client, GatewayIntentBits } = require("discord.js");
const axios = require("axios");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = process.env.TOKEN;
const SHEET_URL = process.env.SHEET_URL;
client.on("ready", () => {
  console.log(`Bot online: ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith("!")) return;

  const args = message.content.split(" ");
  const command = args[0];

  if (command === "!gasto" || command === "!recebi") {
    const amount = parseFloat(args[1]);
    const name = args.slice(2).join(" ");

    if (isNaN(amount)) {
      return message.reply("Valor inválido.");
    }

    try {
      await axios.post(SHEET_URL, {
        channel: message.channel.name,
        amount: amount,
        name: name,
        user: message.author.username
      });

      message.reply(`Registrado em ${message.channel.name}: $${amount}`);
    } catch (error) {
      console.error(error.response?.data || error.message);
      message.reply("Erro ao salvar na planilha.");
    }
  }
});

client.login(TOKEN);