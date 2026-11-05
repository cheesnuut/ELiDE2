# Gallery images

The included SVGs are illustrative style references, not client photos. Keep that
clear in their captions, or replace them with approved client photos before
describing the images as completed sets.

Add an image here (jpg, webp, or SVG; portrait works best), then add one line to
the `ELIDE_GALLERY` array at the top of `assets/gallery.js`:

{ src: "/gallery/your-photo.jpg", label: "Artsy", caption: "Manga wispy" },

Keep the leading slash so images work from both `/` and `/home/`.

The label must be one of the menu names: The Lift, Classic, Volume, Artsy,
Lash Recovery and Lift. It shows as the chip on the photo.
