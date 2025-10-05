const axios = require('axios');

// === CONFIG ===
const EMOTE_NAME = 'Bring It Around'; // Change this to track a different emote
const WEBHOOK_URL = 'https://discord.com/api/webhooks/your_webhook_here';
const CHECK_INTERVAL_MS = 60 * 60 * 1000; // 1 hour

// === MAIN FUNCTION ===
async function checkItemShop() {
  try {
    const response = await axios.get('https://fortnite-api.com/v2/shop?language=en');
    const shopData = response.data?.data;
    const featuredEntries = shopData?.featured?.entries || [];
    const dailyEntries = shopData?.daily?.entries || [];
    const allEntries = [...featuredEntries, ...dailyEntries];
    const allItems = allEntries.flatMap(entry => entry.items || []);
    const emote = allItems.find(item => item.name?.toLowerCase().includes(EMOTE_NAME.toLowerCase()));

    if (emote) {
      await axios.post(WEBHOOK_URL, {
        content: '@everyone',
        embeds: [{
          title: `🕺 "${EMOTE_NAME}" is LIVE in the Fortnite Item Shop!`,
          description: `Time to flex those elbows, King.`,
          color: 0x00ff99,
          thumbnail: {
            url: emote.images?.icon || ''
          },
          footer: {
            text: `Price: ${emote.price || 'Unknown'} V-Bucks`
          }
        }]
      });
      console.log(`[${new Date().toLocaleTimeString()}] ✅ Emote found — Discord ping sent.`);
    } else {
      console.log(`[${new Date().toLocaleTimeString()}] ❌ Emote not found — no ping sent.`);
    }
  } catch (err) {
    console.error(`[${new Date().toLocaleTimeString()}] ⚠️ Error: ${err.message}`);
  }
}

// === KEEP ALIVE LOOP ===
checkItemShop(); // Run immediately
setInterval(checkItemShop, CHECK_INTERVAL_MS); // Run hourly
setInterval(() => {}, 1000); // Prevent Render from exiting
