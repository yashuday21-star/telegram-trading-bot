const TelegramBot = require('node-telegram-bot-api');
const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🚀 Super Trading Bot is LIVE!");
});

bot.on('message', (msg) => {
  if (msg.text !== "/start") {
    bot.sendMessage(msg.chat.id, "I am working 👀 Signals coming soon.");
  }
});
