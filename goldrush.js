import WebSocket from "ws";
import { bot } from "./index.js";

// helper: send whale alerts
function sendWhaleAlert(message) {
  bot.telegram.sendMessage(TELEGRAM_USER_ID, message);
}

const ws = new WebSocket(
  "wss://gr-staging-v2.streaming.covalenthq.com/graphql"
);

// when connection opens, subscribe to Sonic swaps
ws.on("open", () => {
  console.log(" Connected to Goldrush");

  const payload = {
    action: "subscribe",
    stream: "dex_trades",
    chain_id: 146,
  };

  ws.send(JSON.stringify(payload));
});

// handle incoming trade events
ws.on("message", (data) => {
  try {
    const event = JSON.parse(data.toString());

    if (event.type === "trade") {
      const { tx_hash, trader, value_usd, token_symbol } = event;

      // check if trade is >= $5k
      if (value_usd >= 5000) {
        const level = value_usd >= 10000 ? "🚨 Whale" : "🐋 Large";
        sendWhaleAlert(
          `${level} Alert!\n\nWallet: ${trader}\nBought ${value_usd.toFixed(
            2
          )} USD of ${token_symbol}\nTxn: https://sonicscan.org/tx/${tx_hash}`
        );
      }
    }
  } catch (err) {
    console.error("❌ Error parsing message:", err);
  }
});

ws.on("close", () => console.log(" Disconnected from Goldrush"));
ws.on("error", (err) => console.error(" WebSocket error:", err));
