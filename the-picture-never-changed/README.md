# The Picture Never Changed

A short browser game made for an English project. You take photos at age nine, then pick up the camera again at ages 17 and 25. The pictures stay the same as their captions change.

## Play

- [Full game](https://kclintt.github.io/Projects/the-picture-never-changed/)
- [One-minute demo](https://kclintt.github.io/Projects/the-picture-never-changed/demo.html)

You can also download this folder and open `index.html` in your browser. Open `demo.html` for the short version. Keep the files together. There is no installation or build step.

## Controls

- Move the mouse to aim and click to shoot. On touchscreens, tap to position the viewfinder, then select **Take picture**.
- With the viewfinder focused, use the arrow keys to aim and Space or Enter to shoot. Hold Shift for finer movement.
- Photograph anything. Three distinct family moments unlock the next chapter in the full game. The demo needs one.
- Use **Motion** to skip the camera animation. The final playback screen lets you save a photo as a PNG.

## Files

- `index.html` loads the game. `demo.html` opens short mode.
- `game.js` handles the viewfinder, photo capture, story, and playback.
- `rooms.js` draws the cut-paper rooms and characters using Canvas.
- `style.css` styles the controls and animates the camera cutscene.

The camera captures a crop of the room canvas. Playback reuses that same PNG and switches the caption when you select a different age.
