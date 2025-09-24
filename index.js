import "dotenv/config";
import { Telegraf } from "telegraf";

const bot = new Telegraf(process.env.BOT_TOKEN || "");

function sendPushMessage(message) {
  bot.telegram.sendMessage(process.env.CHAT_ID || "", message);
}

sendPushMessage("Sonic AI Alpha Hunter is now online!");

bot.start((ctx) => {
  ctx.reply(
    "👋 Welcome to Sonic AI Alpha Hunter! You’ll get whale alerts here."
  );
});

// test command
bot.command("ping", (ctx) => ctx.reply("pong 🏓"));

// launch
bot.launch();
console.log(" Bot is running...");

export { bot, sendPushMessage };
