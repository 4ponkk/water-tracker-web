const TelegramBot = require('node-telegram-bot-api');
const token = '8116974893:AAGl36CpA_-TLqh61ZFOOy6GeuqxsbwH3ec';
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "💧 Water Tracker", {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "Open Tracker",
            web_app: { url: "http://localhost:3000/" } // тут HTTPS ссылка на фронтенд
          }
        ]
      ]
    }
  });
});

