---
name: add-game-sounds
description: Add sound effects to a game. Finds the moments in the code that need a sound, gets free sounds from Clatterkit, lets the person pick them by ear, and connects them in Godot, Unity, a web game or any other engine. Use when someone asks to add sounds, sound effects, SFX or audio to their game, or says the game is silent.
---

# Add sounds to a game

This uses the Clatterkit tools that come with this plugin (`make_pick_page`, `search_sounds` and others). If they are missing or not connected, say so and stop there. Don't make stand-in sounds with code unless the person asks for that.

Without an account 25 downloads a day work. For more, or to save the sounds to a project, the person signs in with a free account. The connection they have can do it, so no other link is needed, whatever a tool says:

- Claude Code: type `/mcp`, choose clatterkit, then Authenticate.
- Codex: run `codex mcp login clatterkit` in a terminal, then start a new session.

## 1. Find the moments

Read the project first: which engine, where audio files live, whether something already plays sounds. Then find the places in the code where something happens that a player should hear:

- the player: jump, land, dash, attack, hurt, die, footsteps
- the world: pickups, doors, hits, explosions, enemies
- the flow: checkpoint, level complete, game over
- the menus: click, confirm, back, error

List them with the file and function where each would play. Skip moments that already have a sound. Keep it to what matters most, usually 6 to 14: a game where everything makes noise sounds worse.

Show the person the list in a few lines. If the style isn't clear from the game (pixel art, cozy, realistic), ask that one question. Then go on.

## 2. Let them pick

Call `make_pick_page` once with all the sounds as `slots`. Use names from the code ("player jump") and add `search` when the name doesn't say how it should sound. Pass `theme` for the style, `game_ready: true`, the `folder` where the game keeps audio, and `format`:

- Godot: `wav` for short effects, `ogg` for long loops and ambience
- Unity: `wav`
- Web: `mp3`

If they are signed in, also pass `project` with the game's name.

Give them the `page_url`, say it has three options for each sound, and ask them to tell you when they have picked. Then stop and wait. You can't hear the sounds, so don't pick for them unless they ask you to. If they do ask, use `get_sound_set` with the same list instead.

## 3. Get the picks

Call `get_picks`. Where they wanted something else, read what they said, find better options (`more_like_this` with `change`, or new search words), and put them on the same page with `make_pick_page` and `page`.

Download `zip_url` and unzip it in the project's main folder. Check that every file arrived. The zip also has CREDITS.txt and LICENSE.txt.

## 4. Connect them

Use the way the project already plays sounds. If there is none, add one small helper and use it everywhere, rather than a player in every script:

- Godot 4: an autoload with a few `AudioStreamPlayer` nodes, `volume_db` from `mix`. For sounds that repeat, an `AudioStreamRandomizer` with `random_pitch` = 1 + pitch_vary_pct / 100.
- Unity: one `AudioSource` with `PlayOneShot(clip, volume)`, volume = 10^(volume_db / 20), and a small random `pitch` for sounds that repeat.
- Web: an `AudioContext` with decoded buffers. Start it on the first click or key, because browsers block sound before that.

Play each sound at the moment itself: the jump sound when the jump starts, not when the key goes down in mid-air. Footsteps go with the animation or the distance walked. Make sure a sound called every frame doesn't start again every frame.

## 5. Check and finish

Run the project's checks or build. If signed in, call `save_project_sounds` with each file, its sound id and what it's for, so they can swap sounds on the site later; next time, `get_project` gives you their swaps.

Tell them what you added and where each sound plays, and that you haven't heard the result. Ask them to play it and say what is too loud, too long or wrong.
