// index.js
const { Client, GatewayIntentBits } = require("discord.js");
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

// Bot is ready
client.once("ready", () => {
    console.log(`✅ Logged in as ${client.user.tag}!`);
});

// Respond to messages
client.on("messageCreate", message => {
    if (message.author.bot) return;

    if (message.content.toLowerCase() === "!ping") {
        message.reply("🏓 Pong!");
    }

    if (message.content.toLowerCase() === "!hello") {
        message.reply(`Hello ${message.author.username}! 👋`);
    }
});

// Login with your bot token
client.login("YOUR_BOT_TOKEN");
