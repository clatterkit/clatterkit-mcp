---
name: find-sounds
description: Find sound effects or music on Clatterkit for a video, an app, a website or anything else, or swap one sound in a project. Use when someone asks for a particular sound, a few sounds or background music. For adding sounds to a whole game, use add-game-sounds instead.
---

# Find sounds

Use the Clatterkit tools that come with this plugin. If they are missing or not connected, say so and stop there. Don't make stand-in sounds with code unless the person asks for that.

You read about the sounds but can't hear them, so never say how one sounded to you. The person decides by ear.

## Find

1. Call `search_sounds` with what it sounds like: source, material, action, size. "Heavy metal door slam" works better than "door".
2. Offer up to three, each with its `preview_url` and a few words on why it fits.
3. To choose several sounds at once, give them a page to listen on with `make_pick_page`, then read their choices with `get_picks`.

Results after the first `good_matches` are only the closest others. If none fits, try other words once or twice, then say so. `more_like_this` finds alternatives to a sound they nearly like.

## Save

Get only what they picked, with `get_download_link`.

- Web pages and apps: `mp3`. Video editors: `wav`. Godot and Unity: `wav`, or `ogg` for long loops.
- Put the file where the project already keeps audio, with a clear name. Some sounds come in one format only, so keep the ending of the file name you were given. Never overwrite a file without asking.
- Check that each file exists, is not empty and really is audio. A web page saved as `.mp3` means the download failed.
- If they asked for it, connect the sound the way the project already plays audio.

Finish with a short list: what each sound is for, its file and its preview link.

## When a download is refused

Without an account 25 downloads a day work; a free account downloads every free sound. Say which sounds are missing and pass on the reason the tool gave. Then tell the person how to sign in. The connection they have can do it, so no other link is needed, whatever the tool says:

- Claude Code: type `/mcp`, choose clatterkit, then Authenticate.
- Codex: run `codex mcp login clatterkit` in a terminal, then start a new session.

Don't try to get around the limit, and don't save a preview in place of the real file.

## License

Free sounds are CC0: any use, no credit needed. For any other sound, pass on the license the tool returns.
