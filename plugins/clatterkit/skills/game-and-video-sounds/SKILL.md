---
name: game-and-video-sounds
description: Find sound effects and music on Clatterkit and put them in a game, app or video project. Use when the person asks for sounds, SFX, audio or background music for something they are making, or wants to swap a sound that is already there.
---

# Sounds for a game, app or video

Use the Clatterkit tools. You can read about the sounds but not hear them, so never say how one sounded to you. The person decides by ear.

If the Clatterkit tools are missing or not connected, say so and stop there. Don't make stand-in sounds with code unless the person asks for that.

## Just looking for a sound

1. Call `search_sounds` with what it sounds like: source, material, action, size. "Heavy metal door slam" works better than "door".
2. Offer up to three, each with its `preview_url` and a few words on why it fits.
3. Download only what they pick.

Look at `good_matches`: results after that many are only the closest others. If none fits, try other words once or twice, then say so.

## Adding sounds to a project

1. **Read the project first.** Find the engine or framework, the folder where audio already lives, and the events that need a sound. Follow the names and folders already in use.
2. **Pick the format.** Godot: `ogg` or `wav`. Unity: `wav` or `ogg`. Web: `mp3` or `ogg`. For `wav` or `ogg`, also pass `game_ready: true` so loudness is even and silence is trimmed. Add `mono: true` with `wav` for 3D sounds.
3. **Get them together.** For several sounds make one `get_sound_set` call with `slots` (up to 24, such as "player jump", "coin pickup"), a `theme` for the style, `folder`, and `free_only: true` unless the person says they have Clatterkit Pro. Don't do one search per sound.
4. **Save the files.** Download `zip_url` and unzip it in a temporary folder, then copy the sounds into the project. If there is no zip, use the download link of each sound. Keep `LICENSE.txt` and `CREDITS.txt` next to the sounds. Some sounds come only as `wav`, so use the file names you were given. Never overwrite a file the person already has without asking.
5. **Check the files.** Each must exist, not be empty, and really be audio (`file name.ogg`). A web page saved as `.ogg` means the download failed.
6. **Connect them** in the code, if that was asked for, the way the project already plays audio.
7. **Report** a short list: what each sound is for, its file, and its preview link, so the person can listen and ask for swaps.

To swap a sound, call `more_like_this` with its id, or search with different words.

## When a download is refused

Without an account only a few downloads a day work; a free account downloads every free sound. If one is refused, say plainly which sounds are missing and pass on the reason the tool gave. Then tell the person how to sign in. The connection they have can do it, so no other link is needed, whatever the tool says:

- Claude Code: type `/mcp`, choose clatterkit, then Authenticate.
- Codex: run `codex mcp login clatterkit` in a terminal, then start a new session.

Finish the downloads once they have signed in. Don't try to get around the limit, and don't save a preview in place of the real file.

## License

Free sounds are CC0: any use, no credit needed. For any other sound, pass on the license the tool returns.
