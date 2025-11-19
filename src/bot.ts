// This file runs in a separate process from the Next.js app.
import { Client, GatewayIntentBits, Partials } from 'discord.js';
import axios from 'axios';

// The bot will automatically use the environment variables from the .env file.
const { DISCORD_TOKEN, DISCORD_CHANNEL_ID, API_ENDPOINT } = process.env;

if (!DISCORD_TOKEN || !DISCORD_CHANNEL_ID) {
    console.error("BOT ERROR: Missing DISCORD_TOKEN or DISCORD_CHANNEL_ID for Discord bot.");
    // We exit here because if the bot can't configure itself, it can't run.
    process.exit(1); 
}

// Default to the deployed API endpoint if it's not set locally
const targetApiEndpoint = API_ENDPOINT || `https://${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}.web.app/api/ingest`;

if (!targetApiEndpoint) {
    console.error("BOT ERROR: API_ENDPOINT is not defined and could not be constructed. The bot doesn't know where to send messages.");
    process.exit(1);
}

const bot = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
    ],
    partials: [Partials.Channel],
});

bot.once('ready', () => {
    console.log(`Bot logged in as ${bot.user?.tag}!`);
    console.log(`Bot listening for messages in channel ID: ${DISCORD_CHANNEL_ID}`);
    console.log(`Bot forwarding messages to: ${targetApiEndpoint}`);
});

bot.on('messageCreate', async (message) => {
    // Ignore messages from bots, and only continue if the bot is fully ready.
    if (message.author.bot || !bot.isReady()) {
        return;
    }
    
    // Process messages from the specified channel OR direct messages to the bot.
    if (message.channel.id === DISCORD_CHANNEL_ID || !message.guild) {
        console.log(`Bot processing message: "${message.content}"`);
        try {
            // Forward the message content to our Next.js API endpoint.
            const response = await axios.post(targetApiEndpoint, { post: message.content });
            console.log('Bot successfully sent message to app:', response.data);
            // React with a checkmark to show the message was processed.
            message.react('✅');
        } catch (error: any) {
            console.error('Bot error sending message to app:', error.response ? error.response.data : error.message);
            // React with a cross to show there was an error.
            message.react('❌');
        }
    }
});

// Login to Discord.
bot.login(DISCORD_TOKEN).catch(err => {
    console.error("Bot failed to login:", err);
    process.exit(1);
});
