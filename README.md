# AniTracker

**Your anime life, together.** AniTracker is a Discord bot that brings AniList activity, anime discovery, personal collections, reviews, stats, and community features into your server.

Track what your friends are watching, keep your own lists organized, share recommendations, and look back on your anime year — without leaving Discord.

## What it does

### Live AniList activity
- Follow AniList users with `/track` and stop following them with `/untrack`.
- Post activity updates to a channel you choose.
- Let members enable or pause their own activity posts with `/tracking`.
- See who is tracked with `/list` and `/whostracking`.

### Anime discovery
- Look up titles with `/anime info` and search with `/anime search`.
- Explore trending, popular, and highly rated titles with `/anime trending`.
- Find something to watch with `/anime random`, including genre and vibe filters.
- Check upcoming episodes for your current rotation with `/anime airing`.
- Browse AniList favourites with `/favorites` and discover community picks with `/recommendanimes`.

### Profiles and personal collections
- Build a profile with `/profile` and customize it through `/settings`.
- Keep a Watch Later list, favourites, and a current In Rotation list.
- Create and manage custom collections with `/collection`.
- Add notes, organize lists, and keep your anime corner personal.

### Reviews, ratings, and community
- Write, read, and browse reviews with `/review`.
- Rate titles from 1–10 with `/rate`.
- Explore ratings with `/ratings`.
- Recommend anime to the server with `/recommend`.
- Compare activity through `/stats`, `/leaderboard`, and `/watched`.

### Recaps and server tools
- Get a shareable monthly recap with `/recap`.
- Configure server features with `/serversettings`.
- Choose the activity channel with `/setchannel`.
- Use `/update` for server update announcements.
- Open `/help` in Discord for the current command and interaction guide.

> AniTracker's command list and options can evolve. The in-Discord `/help` command is the best place to check the commands currently registered by the bot.

## Requirements

- Node.js **20 or newer** recommended.
- A Discord application and bot token.
- A Discord server where you can install the bot.
- An AniList account for account linking and personal AniList features.
- Upstash Redis credentials for shared, persistent storage in a hosted deployment. Without them, AniTracker can use its local storage fallback.

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/sxpehr/AniTracker.git
cd AniTracker
```

### 2. Install dependencies

```bash
npm ci
```

If you are setting up the project without a lockfile, use `npm install` instead.

### 3. Configure environment variables

Create a file named `.env` in the project root:

```env
# Required: Discord bot token
DISCORD_TOKEN=your_discord_bot_token

# Optional: explicit Discord application ID
# If omitted, the bot can use its logged-in application ID.
CLIENT_ID=your_discord_application_id

# Optional: polling interval in minutes (defaults to 3)
POLL_MINUTES=3

# Recommended for persistent hosted storage
UPSTASH_REDIS_REST_URL=https://your-database.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_upstash_rest_token

# Optional: AniList account linking (OAuth)
ANILIST_CLIENT_ID=your_anilist_client_id
ANILIST_CLIENT_SECRET=your_anilist_client_secret
PUBLIC_URL=https://your-public-domain.example

# Optional: dashboard access
DASHBOARD_PASSWORD=choose_a_strong_unique_password
DASHBOARD_SESSION_SECRET=use_a_long_random_secret

# Optional: used as a fallback for the dashboard session secret
# OAUTH_STATE_SECRET=use_a_different_long_random_secret

# Optional: dashboard deploy integration
# RENDER_DEPLOY_HOOK_URL=https://api.render.com/deploy/...

# Optional: public server port (defaults to 3000)
PORT=3000
```

Keep your real values private. **Never commit your `.env` file, bot token, AniList client secret, Redis token, or dashboard password.**

### 4. Set up AniList OAuth (optional)

To enable `/signin` and link Discord accounts to AniList:

1. Create an OAuth application in your AniList developer settings.
2. Set `ANILIST_CLIENT_ID` and `ANILIST_CLIENT_SECRET`.
3. Set `PUBLIC_URL` to the public base URL where AniTracker is hosted.
4. Set the OAuth application's redirect URL to:

   ```
   https://your-public-domain.example/auth/anilist/callback
   ```

Use the same public URL in your environment configuration. OAuth is optional; the bot can still run without AniList account linking.

### 5. Start the bot

```bash
npm start
```

AniTracker registers its slash commands when it starts. Give Discord a little time to make newly registered commands available.

For local development, you can run the syntax check:

```bash
npm run check
```

To manually register commands to a test server, the project also provides:

```bash
GUILD_ID=your_test_server_id npm run deploy-commands
```

Use this only when you specifically want to deploy commands to a test guild.

## Invite and permissions

Install AniTracker using your Discord application's installation settings. The bot needs access to the channels where it will operate.

The main activity channel needs these permissions:

- View Channel
- Send Messages
- Embed Links
- Read Message History

The invite configuration also requests permissions for sending messages in threads, attaching files, adding reactions, and using external emojis, which support other bot features.

For server configuration commands such as `/setchannel`, `/serversettings`, and `/update`, the user needs the relevant **Manage Server** permission.

## Dashboard

When the web dashboard is enabled and the app is running, open:

```
https://your-public-domain.example/dashboard
```

Set `DASHBOARD_PASSWORD` before using it. Use a strong, unique password and keep the dashboard URL and credentials private.

The dashboard is served by the same application as the bot. If you are hosting behind a reverse proxy, configure HTTPS and make sure the proxy setup matches your hosting provider.

## Storage and deployment notes

- AniTracker uses Upstash Redis when both `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are configured.
- A local storage fallback is available for development. Local files are not a substitute for durable storage on an ephemeral hosting platform.
- Keep your environment variables configured in your hosting provider's secret/environment settings rather than placing secrets in source control.
- The app listens on `PORT` when provided by the host, otherwise port `3000`.

## Project structure

```text
AniTracker/
├── dashboard/       # Web dashboard, routes, and browser assets
├── features/        # Profiles, collections, reviews, stats, themes, and more
├── data/            # Local runtime data (not committed)
├── anilist.js       # AniList API integration
├── commands.js      # Slash-command definitions
├── index.js         # Bot and web server entry point
├── oauth.js         # AniList account-linking flow
├── storage.js       # Redis and local storage
├── package.json
└── package-lock.json
```

## Development and contribution

1. Create a feature branch rather than committing directly to `main`.
2. Make your changes and run `npm run check`.
3. Open a pull request and wait for the automated checks and review before merging.

The current check script validates JavaScript syntax across the main application, feature modules, and dashboard files. It is a useful quick check, but it is not a replacement for testing the bot's actual Discord interactions.

## Security

Please don't post tokens, passwords, OAuth secrets, private user data, or database credentials in issues or pull requests.

If you discover a security issue, avoid publishing exploit details or secrets in a public issue. Contact the repository owner privately so the issue can be investigated.

## Credits

- Anime metadata and user lists: [AniList](https://anilist.co/)
- Discord integration: [discord.js](https://discord.js.org/)
- Persistent key-value storage: [Upstash Redis](https://upstash.com/)

---

Made for anime fans who like keeping their watchlists, friends, and community in one place.
