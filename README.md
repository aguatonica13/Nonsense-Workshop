# Nonsense Workshop

A V-Slice Friday Night Funkin' mod.

## Download

All mod files are in one ZIP: **https://files.catbox.moe/z84p4x.zip** (35 MB).
Unzip it and put the folder in the `mods` folder of a V-Slice build.

All mod files are now in this repository, so the GitHub "Code -> Download ZIP"
button (or the release asset) gives you the whole mod. The ZIP above is a backup.

## Song

- **Verified** — stage `wikiPage`. A scrolling Wikipedia page on a black
  background, seen through the same fisheye lens as *Bumfuzzle* and *Dogsong*.
  No characters are drawn.

## Stage `wikiPage`

- The page scrolls from the start of the song.
- The scroll speeds up a little on each camera bop and then eases back, so the
  page still ends in the same place.
- The page is pinned to the screen, so the camera zoom does not move it.
- The characters, the health bar, the icons and the opponent arrows are hidden.
- The rating popup and the combo number popup stay visible.
- The player arrows sit in the middle of the screen.
- A death restarts the song at once.

## Event `Split Notes`

Add the event in the chart editor and pick `On` or `Off` in the dropdown.

- `On` — the left pair of arrows moves to the left side of the screen and the
  right pair moves to the right side, each with a small space at the edge.
- `Off` — the arrows go back to the middle.

On a phone or a tablet the event does not split the arrows. `On` turns the
player line upscroll instead: the arrows go to the top edge and the notes come
up from the bottom edge. `Off` puts the line back the way the phone had it.

Notes, hold notes, hold covers and splashes move with their arrow. A song
start, a retry or a restart always puts the arrows back in the middle.

The space at the edge and the gap between a pair scale with the screen width,
so the event also fits a phone.

## Note kind `Chromatic Note`

Pick `Chromatic Note` in the note kind dropdown of the chart editor.

- When the player hits one of these notes, the red and the blue channel of the
  picture pull apart and fall back to normal in about a quarter of a second.
- The effect covers every camera, so the stage, the characters, the arrows, the
  health bar and the text all split.
- The split is a little stronger near the screen edge.
- A hit of the opponent and a miss do not start the effect.
- Other filters stay on, for example the fisheye lens of `wikiPage`.

## Files

| Path | What it does |
| --- | --- |
| `scripts/stages/wikiPage.hxc` | the stage |
| `scripts/events/SplitNotes.hxc` | the Split Notes event |
| `scripts/modules/WikiMiddlescroll.hxc` | middle scroll for the chart editor |
| `scripts/notekinds/ChromaticNote.hxc` | the Chromatic Note note kind |
| `data/stages/wikiPage.json` | stage props and the hidden characters |
| `shared/shaders/inverseFisheye.frag` | the lens shader |
| `shared/shaders/chromaticAberration.frag` | the aberration shader |
| `shared/images/wiki/page.png` | the page art |

## Install

Put the folder in `mods/` of a V-Slice build and start the game.
