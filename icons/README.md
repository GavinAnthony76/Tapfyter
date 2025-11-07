# App Icons

This directory should contain the following PNG icon files for the PWA:

- icon-72.png (72x72)
- icon-96.png (96x96)
- icon-128.png (128x128)
- icon-144.png (144x144)
- icon-152.png (152x152)
- icon-192.png (192x192)
- icon-384.png (384x384)
- icon-512.png (512x512)

## How to Generate Icons

### Option 1: Use the Icon Generator Tool
1. Open `../tools/icon-generator.html` in your web browser
2. Click "Download All Icons" or download each size individually
3. Save all PNG files to this directory

### Option 2: Convert from SVG
Use the provided `icon.svg` file with any of these tools:

**Using ImageMagick:**
```bash
for size in 72 96 128 144 152 192 384 512; do
  convert icon.svg -resize ${size}x${size} icon-${size}.png
done
```

**Using Inkscape:**
```bash
for size in 72 96 128 144 152 192 384 512; do
  inkscape icon.svg -w ${size} -h ${size} -o icon-${size}.png
done
```

**Using Online Tools:**
- https://cloudconvert.com/svg-to-png
- https://convertio.co/svg-png/
- https://svgtopng.com/

### Option 3: Use Graphic Design Software
1. Open `icon.svg` in:
   - Adobe Illustrator
   - Figma
   - Sketch
   - GIMP
   - Photoshop
2. Export at each required size

## Temporary Fallback

The SVG file will work for development, but PNG files are recommended for production use to ensure compatibility across all devices and browsers.
