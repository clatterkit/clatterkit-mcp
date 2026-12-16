# Clatterkit plugin

Ask Claude or Codex for sound effects and music in plain words. It searches [Clatterkit](https://clatterkit.com), gives you previews to listen to, and puts the files you want in your project with clear names.

Try:

- "Add sounds to my game"
- "Find a heavy metal door slam, under 2 seconds"
- "Swap the coin sound for something softer"

No account is needed to search, listen and download 25 sounds a day. Sign in with a free account to download every free sound: in Claude Code type `/mcp`, choose clatterkit, then Authenticate; for Codex run `codex mcp login clatterkit`. Free sounds are CC0: use them anywhere, no credit needed.

## Install

Claude Code:

```
/plugin install clatterkit --marketplace clatterkit/clatterkit-mcp
```

Codex:

```sh
codex plugin marketplace add clatterkit/clatterkit-mcp
codex plugin add clatterkit@clatterkit
```

Start a new session afterwards.

## What is inside

- **Two skills**, plain instructions for your AI app: `add-game-sounds` finds the moments in a game that need a sound, lets you pick by ear and connects them; `find-sounds` is for single sounds, music, videos and apps.
- **One connection** to `https://clatterkit.com/mcp/sounds`, run by Clatterkit.

The plugin has no scripts or hooks, and nothing runs on your computer by itself. When you ask for files, your AI app downloads them from clatterkit.com.

## What is sent

Your app sends the search words, the sound ids and the options it picks to clatterkit.com. It may add a few words on what the sounds are for, such as "Godot platformer". Your project files are not sent. See the [privacy policy](https://clatterkit.com/privacy).

## License

The plugin is [MIT](LICENSE). The sounds have [their own license](https://clatterkit.com/license.html), and the Clatterkit name and logo are not covered by the MIT license.
