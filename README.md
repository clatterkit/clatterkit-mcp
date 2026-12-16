# Clatterkit MCP server

Let Claude, Cursor, VS Code, Windsurf or any [MCP](https://modelcontextprotocol.io) app search [Clatterkit](https://clatterkit.com)'s sound effects and music, play previews, put together whole sound kits for a game, and hand you download links. Free sounds are CC0.

The server is hosted by Clatterkit. You don't install or run anything: you add a URL to your app.

![A small MCP client using the stdio bridge to list the tools and search for "door slam" on the live server](docs/demo.gif)

| Endpoint | Sign-in | What it can do |
| --- | --- | --- |
| `https://clatterkit.com/mcp/sounds` | None | Search, previews, sound sets, details, more like this, free (CC0) downloads |
| `https://clatterkit.com/mcp/all-access` | Your Clatterkit account (OAuth) | All of the above, plus paid downloads and making new sounds with AI (`generate_sound`) |

Both speak **Streamable HTTP**. This repository holds the documentation, the registry manifest ([`server.json`](server.json)) and an optional [stdio bridge](#clients-without-remote-mcp-stdio-bridge) for apps that can only start local servers. The server code is not open source.

## Plugin for Claude Code and Codex

The plugin adds the connection and a skill that finds the sounds a project needs and puts the files in it. A few downloads a day work without an account; sign in with a free account for every free sound.

Claude Code:

```sh
claude plugin marketplace add clatterkit/clatterkit-mcp
claude plugin install clatterkit@clatterkit
```

Codex:

```sh
codex plugin marketplace add clatterkit/clatterkit-mcp
codex plugin add clatterkit@clatterkit
```

Start a new session and ask, for example, "Find the sounds my platformer needs and add them as ogg". What is inside and what it sends: [plugins/clatterkit](plugins/clatterkit/README.md).

## Setup

Use `https://clatterkit.com/mcp/sounds` to start. Swap in `https://clatterkit.com/mcp/all-access` if you want to sign in (see [Sign-in](#sign-in)).

### Claude (claude.ai, Claude Desktop, mobile)

**Settings > Connectors > Add custom connector**. Name it `Clatterkit` and paste the URL. For `/mcp/all-access`, Claude opens the Clatterkit sign-in page the first time you connect.

### Claude Code

```sh
claude mcp add --transport http clatterkit https://clatterkit.com/mcp/sounds
```

For the signed-in endpoint, add `https://clatterkit.com/mcp/all-access` instead, then run `/mcp` inside Claude Code and choose **Authenticate** for `clatterkit`.

### Cursor

In `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "clatterkit": {
      "url": "https://clatterkit.com/mcp/sounds"
    }
  }
}
```

### VS Code (GitHub Copilot agent mode)

In `.vscode/mcp.json` in your project, or with **MCP: Add Server** from the Command Palette:

```json
{
  "servers": {
    "clatterkit": {
      "type": "http",
      "url": "https://clatterkit.com/mcp/sounds"
    }
  }
}
```

### Windsurf

In `~/.codeium/windsurf/mcp_config.json` (or **Windsurf Settings > Cascade > MCP Servers > View raw config**):

```json
{
  "mcpServers": {
    "clatterkit": {
      "serverUrl": "https://clatterkit.com/mcp/sounds"
    }
  }
}
```

### Any other MCP client

Add a remote MCP server with transport **Streamable HTTP** and the URL `https://clatterkit.com/mcp/sounds`. Clients POST JSON-RPC to it. No headers or keys are needed. For `/mcp/all-access`, the client must support MCP authorization (OAuth 2.1 with PKCE and dynamic client registration); it finds everything it needs from the server's `401` reply.

### Clients without remote MCP (stdio bridge)

If your app can only start local (stdio) servers, use the bridge in this repository. It needs Node 18 or newer and has no dependencies:

```json
{
  "mcpServers": {
    "clatterkit": {
      "command": "npx",
      "args": ["-y", "github:clatterkit/clatterkit-mcp"]
    }
  }
}
```

Or from a copy of this repository: `"command": "node", "args": ["/path/to/clatterkit-mcp/bin/clatterkit-mcp.mjs"]`.

To try it from a copy of this repository, run `node examples/search.mjs "door slam"`: a small example client starts the bridge, lists the tools and runs one search (the GIF above shows it).

The bridge connects to `/mcp/sounds` and does not sign in. For the signed-in endpoint from a stdio-only app, use a bridge that handles OAuth, such as [`mcp-remote`](https://www.npmjs.com/package/mcp-remote): `"args": ["-y", "mcp-remote", "https://clatterkit.com/mcp/all-access"]`.

## Tools

| Tool | Arguments | What it does |
| --- | --- | --- |
| `search_sounds` | `query`, `type`, `kind` (`sfx` or `music`), `free_only`, `min_seconds`, `max_seconds`, `limit` (up to 25), `offset`, `used_for` | Searches sound effects and music with plain words or a whole scene. Each result has a preview link, a page link, its license, and a download link for free sounds. An empty query lists the newest sounds. |
| `get_sound_set` | `set` or `slots`, `theme`, `per_slot` (up to 3), `free_only`, `used_for` | A whole kit in one call: each slot (player jump, coin pickup, enemy hit, UI confirm...) gets its best match, no sound used twice, with a suggested file name and download link. Use a ready-made set or list up to 24 slots of your own. |
| `list_sound_sets` | none | The ready-made sets for `get_sound_set` (platformer, RPG combat, UI, sci-fi shooter, horror and more) and the slots each fills. |
| `get_sound` | `id` | Everything about one sound: description, tags, length, license, preview and download links, and similar sounds. |
| `more_like_this` | `id`, `limit` | Sounds similar to one sound, for finding variations. |
| `list_categories` | none | The kinds of sound (Impacts, Whooshes, UI, Music...) with how many sounds and free sounds each has. |
| `get_download_link` | `id`, `used_for` | A direct download link. Free sounds: a permanent link. Paid sounds: a link that works for one hour, only for a signed-in account that can download them; otherwise it explains how to unlock the sound. |
| `account_status` | none | Whether you're signed in, your plan, and what you have left: paid downloads, AI generations and Sparks. |
| `generate_sound` | `prompt` (required), `seconds` (0.5 to 10), `style`, `used_for` | Makes a new sound effect with AI when search finds nothing that fits. Needs `/mcp/all-access` and costs AI generations or Sparks (see below). Returns download links that work for 24 hours. |

`used_for` is optional and anonymous: a few words on what the sounds are for ("Godot platformer", "YouTube intro") that help Clatterkit decide which sounds to make next. Never put names or personal details in it.

All tools except `generate_sound` only read: they can't buy anything or change your account.

## Sign-in

`/mcp/sounds` needs no account. `/mcp/all-access` asks you to sign in once:

1. You add `https://clatterkit.com/mcp/all-access` to your app.
2. The app opens a Clatterkit page in your browser. You sign in (Google, an email link or a password) or create a free account, then choose **Allow**.
3. The app gets a token for your account only and refreshes it by itself. It never sees your password.

To disconnect, remove the connector or server from your app. You need to sign in again only if the app asks.

## Sparks

Making sounds with `generate_sound` costs **Sparks** (or AI generations, if your plan includes them; those are used first).

- Every signed-in account gets free Sparks each day: 3 a day for new accounts, 5 a day once one of your sounds is approved for the library. The daily top-up stops at 15.
- 1 Spark makes one generation: 3 takes when you set `seconds`, 1 take when the model picks the length.
- When you run out, the tool says when more arrive. `account_status` shows how many you have.
- Searching and downloading library sounds never costs Sparks, so search first.

## Sounds have their own license

This repository's MIT license covers its code and documentation, not the sounds.

- **Free sounds are CC0** (public domain): use them anywhere, no credit needed.
- **Paid sounds** follow the Clatterkit license at [clatterkit.com/license.html](https://clatterkit.com/license.html).

## Trademark

The code is MIT licensed, but the **Clatterkit name and logo are not**. If you fork this repository, please give your fork a different name and do not use the Clatterkit logo, so people don't mistake it for the official one.

## More

- Clatterkit for AI apps: [clatterkit.com/ai](https://clatterkit.com/ai)
- The same catalog as a plain HTTP API: [clatterkit.com/api/openapi.json](https://clatterkit.com/api/openapi.json)
- [Privacy](https://clatterkit.com/privacy) and [terms](https://clatterkit.com/terms)
- [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md)

## License

[MIT](LICENSE) © 2026 Clatterkit
