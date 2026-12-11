# Urban Explorer — Old Version (No Minimap / No Monsters)

This rebuilt project keeps the original eight-div HTML layout, room navigation, back/turn-around button, and mobile camera controls. It does not include a minimap, monster system, monster images, player/monster markers, or blood-alert graphics.

## Files
- `index.html` — the original eight clickable layout divs.
- `style.css` — photo background, navigation arrow artwork, and mobile controls.
- `script.js` — room navigation and mobile photo panning.
- `images/` — room photos, direction arrows, and the original curved back-button PNG.

## Navigation restored
- Outside Building → Main Entrance Foyer through the front door.
- Main Entrance Foyer → Dark Room; it also connects to the red-railing stairwell.
- Dark Room → Brick Doorway using the bottom curved button (Turn Around).
- Brick Doorway → Dark Room using the bottom curved button; it also connects to the red-railing stairwell.
- Yellow Classroom → Green Stairwell using the bottom curved button.
- Green Stairwell → Tiled Corridor using the upper doorway; its bottom button returns to Yellow Classroom.
- Outdoor route: Outside Building → Overgrown Path → Trees / Courtyard → Chimney Courtyard or Tiled Corridor.

## Mobile
At 700px screen width or narrower, the lower-left and lower-right areas turn the photo view. They reuse the original curved back-button artwork rotated sideways, have transparent backgrounds (no black boxes), slide smoothly, and stop at the photograph's edges. On wider screens these camera controls are disabled.

## Image-source note
The original full-resolution Brick Doorway (`181313`) and Green Stairwell (`182018`) photos were not present in the saved ZIP archives. Their image areas were recovered from the user's labeled room-map reference, so those two files are lower resolution than the other room photographs. The other nine room photos and the arrow/back-button artwork are copied from the saved project archive.
