import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

const DISCORD_USER_ID = "1256516173785469012";

// Discord badge mappings
const DISCORD_BADGES = {
  1: { id: 'staff', description: 'Discord Staff', icon: 'https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png' },
  2: { id: 'partner', description: 'Partnered Server Owner', icon: 'https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png' },
  4: { id: 'hypesquad', description: 'HypeSquad Events', icon: 'https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png' },
  8: { id: 'hypesquad_bravery', description: 'HypeSquad Bravery', icon: 'https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png' },
  64: { id: 'hypesquad_bravery', description: 'HypeSquad Bravery', icon: 'https://cdn.discordapp.com/badge-icons/8a88d63823d8a71cd5e390baa45efa02.png' },
  128: { id: 'hypesquad_brilliance', description: 'HypeSquad Brilliance', icon: 'https://cdn.discordapp.com/badge-icons/011940fd013da3f7fb926e4a1cd2e618.png' },
  256: { id: 'hypesquad_balance', description: 'HypeSquad Balance', icon: 'https://cdn.discordapp.com/badge-icons/3aa41de486fa12454c3761e8e223442e.png' },
  512: { id: 'early_supporter', description: 'Early Supporter', icon: 'https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png' },
  16384: { id: 'bug_hunter_2', description: 'Bug Hunter Level 2', icon: 'https://cdn.discordapp.com/badge-icons/848f79194d4be5ff5f81505cbd0ce1e6.png' },
  131072: { id: 'verified_bot_developer', description: 'Early Verified Bot Developer', icon: 'https://cdn.discordapp.com/badge-icons/6df5892e0f35b051f8b61eace34f4967.png' },
  262144: { id: 'certified_moderator', description: 'Moderator Programs Alumni', icon: 'https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png' },
  4194304: { id: 'active_developer', description: 'Active Developer', icon: 'https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da12695d9.png' },
};

function parseBadges(publicFlags: number) {
  const badges = [];
  for (const [flag, badge] of Object.entries(DISCORD_BADGES)) {
    if ((publicFlags & parseInt(flag)) !== 0) {
      badges.push(badge);
    }
  }
  return badges;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Discord profile endpoint using Discord Bot API + Lanyard
  app.get("/api/discord/profile", async (req, res) => {
    try {
      // Fetch user data from Discord API (for complete badge information)
      let discordUser;
      let discordBadges = [];
      
      if (process.env.DISCORD_BOT_TOKEN) {
        try {
          const discordResponse = await fetch(`https://discord.com/api/v10/users/${DISCORD_USER_ID}`, {
            headers: {
              'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
          });

          if (discordResponse.ok) {
            discordUser = await discordResponse.json();
            // Parse all badges from Discord API
            discordBadges = parseBadges(discordUser.public_flags || 0);
            console.log('Discord API user data:', discordUser);
            console.log('Detected badges:', discordBadges);
          }
        } catch (error) {
          console.error('Error fetching from Discord API:', error);
        }
      }

      // Fetch presence data from Lanyard API
      const lanyardResponse = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`);
      
      if (!lanyardResponse.ok) {
        throw new Error(`Lanyard API responded with status: ${lanyardResponse.status}`);
      }

      const lanyardData = await lanyardResponse.json();

      if (!lanyardData.success || !lanyardData.data) {
        throw new Error('Invalid response from Lanyard API');
      }

      const lanyard = lanyardData.data;

      // Use Discord API data if available, otherwise fall back to Lanyard
      const userData = discordUser || lanyard.discord_user;
      const badges = discordBadges.length > 0 ? discordBadges : parseBadges(lanyard.discord_user.public_flags || 0);

      // Format the response to match our schema
      const profile = {
        user: {
          id: userData.id,
          username: userData.username,
          discriminator: userData.discriminator || '0',
          avatar: userData.avatar,
          banner: userData.banner || null,
          accentColor: userData.accent_color || null,
          publicFlags: userData.public_flags || 0,
        },
        presence: {
          status: lanyard.discord_status,
          activities: lanyard.activities || [],
          clientStatus: lanyard.active_on_discord_desktop || lanyard.active_on_discord_mobile || lanyard.active_on_discord_web 
            ? {
                desktop: lanyard.active_on_discord_desktop ? 'online' : undefined,
                mobile: lanyard.active_on_discord_mobile ? 'online' : undefined,
                web: lanyard.active_on_discord_web ? 'online' : undefined,
              }
            : undefined,
        },
        badges,
      };

      res.json(profile);
    } catch (error) {
      console.error('Error fetching Discord profile:', error);
      res.status(500).json({ 
        error: 'Failed to fetch Discord profile',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
