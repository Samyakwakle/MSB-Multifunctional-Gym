# MSB Multifunctional Gym — Image Assets Guide

All 7 unique photos in this folder are in WebP format and under 70 KB each. Duplicate files from the original batch were removed so only one copy of each photo is used.

## Current Photos

| Filename | Dimensions | Orientation | Used For |
| --- | --- | --- | --- |
| `msb-strength-olympic-lifting-zone-logo.webp` | 680 × 382 | Landscape | Hero background, Zones, Gallery |
| `msb-main-gym-floor-turf-cardio.webp` | 680 × 382 | Landscape | About section, Zones, Gallery |
| `msb-crossfit-rig-punching-bag-mural.webp` | 680 × 382 | Landscape | Zones, Gallery |
| `msb-cardio-airbikes-free-weights-zone.webp` | 680 × 510 | Landscape | Zones, Gallery |
| `msb-functional-training-tire-kettlebells.webp` | 680 × 382 | Landscape | Zones, Gallery |
| `msb-dumbbell-rack-closeup.webp` | 287 × 510 | Portrait | Gallery |
| `msb-heavy-bag-rig-portrait.webp` | 287 × 510 | Portrait | Gallery |

## Replacing with High-Resolution Owner Photos

When the owner provides newer or higher-resolution photos:
1. Export photos as **WebP** (aim for under **200 KB** per image; 1200–1600px wide for landscape, 800–1000px wide for portrait).
2. Replace the matching file in `assets/images/` using the same filename, **or** add a new file and update its `src`, `width`, `height`, `orientation`, and `alt` in `data/content.json` (and `index.html` if replacing the Hero or About image).
3. Avoid cropping out people, equipment, or wall signage—keep `data-orientation` (`landscape` or `portrait`) and exact `width`/`height` attributes accurate.
