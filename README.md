# AvO Colour Palette Generator 2025

A quick experiment to test out colour palettes for the AvO project.

I want a limited colour palette for AvO, similar to the NES colour palette.
This is a stylistic choice, because my brain likes working with these sort of
logical pixel art-based constraints, which results in some consistency in AvO's
artwork.

Here are the (self-imposed) rules:
- palette should have 64 colours.
- we should have 12 colour hues.
- each hue should have 12 distinct _brightness_ values.
- we should have 8 grayscale colours, which must include black, white, and
  no-colour (i.e. transparent).
- we should have 8 high-saturation colours.

Here's what the app does:
- it generates a 64-colour palette, based on the config values in main.js
- you can click on a colour from the palette to add it to a smaller
  "selection" box. This helps with comparing colours side by side.
  - Click on the colour in the "selection" box to remove it.