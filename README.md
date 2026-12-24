# For Kanmanii

Double-click **For Kanmanii.html** in `C:\WebPractice\V1` to open the entire experience in a desktop browser. This is the only file you need to keep together for offline reading. The separate copy in the Codex outputs folder is a snapshot of the same build.

## Before you share it

- The file includes the photos, both letters, music, games and personal notes. Anyone who gets a copy can read or extract the contents. Keep the file and project private. Nothing was published.
- No account, remote font, analytics service or reply form is involved. Progress uses the current browser's local storage when available. The last three personal choices only change the text on screen.
- Sound starts off. Use the speaker for music and effects, or the sliders to choose them separately. Simple lettering, larger text and reduced motion are there too.
- To preview the first visit again, open a fresh private window or use **Chapters → Envelope**. Each finished game has a Replay button.
- On phones, some file viewers only preview HTML. Use a browser that runs JavaScript, or serve the contents of `dist` from a private, access-controlled site. The static site itself has no sign-in.
- The photos you provided remain in the original folder. The site reads copies under `public/photos`. Publish only the compiled files if you ever choose to host this, since the project root contains original photos.

## Make it your own

Open **src/personal.ts** in your editor. Change the text between quotation marks. Keep the surrounding brackets and commas. Save the file, then run `npm run build` in the project folder to refresh `dist` and `For Kanmanii.html`.

| Setting | What it changes |
| --- | --- |
| `name`, `sender`, `opening`, `ending` | Envelope and letters |
| `photos`, `coverPhoto`, `puzzlePhoto` | Album, Polaroid and nine-piece puzzle. Add JPG, PNG or WebP files inside public/photos. |
| `characters` | The four poses used for the couple. Replace paths with other local files if desired. |
| `stars`, `joke`, `cardPairs`, `hidden` | Six stars, six matches and seven little objects. Keep these counts. Dates are optional. |
| `notes` | Fifty folded notes. Add as many lines as you like. |
| `listening`, `promises`, `flowers`, `extras`, `replies` | Reflections, commitments, garden, Easter eggs and final responses |

The date star currently suggests a future day together. Replace its text and fill in the empty date field to use a shared date. The bear’s certificate supplies the playful joke. The photo captions use details visible in the pictures.

## Development

The source uses React, TypeScript, Tailwind CSS, Framer Motion, Canvas and Vite. Use Node.js 22.12+ or 24. Run these commands in the project directory.

```powershell
npm ci
npm run dev
```

The development command prints a local address. `npm run build` type-checks and creates the production site, then embeds the assets in the standalone file. `npm run preview` serves the compiled site on the same computer. Neither command publishes it.

## Art and audio

The built-in ImageGen tool produced six illustrations from written descriptions. No personal photos were sent to the illustration tool. The runtime uses the following WebP files in **C:\WebPractice\V1\public\art**.

- `desk.webp` and `envelope.webp` form the opening.
- `her.webp`, `him.webp`, `together.webp` and `listening.webp` come from the couple sheet.
- `room.webp` and `meadow.webp` are the bedroom and evening garden.
- `bear.webp`, `butterfly.webp`, `flower.webp`, `moon.webp`, `letter.webp`, `chocolate.webp`, `note.webp`, `snapshot.webp`, `rabbit.webp`, `cat.webp`, `watering.webp` and `book.webp` come from the small objects sheet.

Sound generated the original instrumental and effects in `public/sounds`. The music has a shortened quiet tail. The opening combines a seal pop with a page sound. Playback levels were adjusted for the site. Font and library notices are included in `public/credits.txt`.

## Illustration prompts

### Desk

Use case: illustration-story. Asset: full-bleed extra WIDE 16:9 horizontal background painting for a premium intimate indie stationery game. Paint a sunlit romantic writing table seen from DIRECTLY ABOVE in masterfully detailed Japanese storybook watercolor and colored pencil, soft painterly realism, traditional handmade textures. Most of canvas is the BARE EMPTY tabletop, bright buttery ivory whitewashed wood boards with very light thin horizontal honey-colored grain and knots. Delicate dappled leaf shadows, glowing golden sunbeams from top left, dusty flecks of light. Frame the composition with still-life objects cropped dramatically by the OUTER edges only. Top LEFT corner a gorgeous lush diagonal bunch of open blush pink garden roses, fresh sage leaves and airy white baby's breath cropped by top and left. Top RIGHT edge a rounded glass jar candle with golden flame and molten wax casting a cozy glow, a little curled trailing pale pink satin ribbon and small sprig of flowers. Bottom right corner a stack of vintage cream journals, rose pink linen binding, a burgundy and gold fountain pen diagonally across and one loose pink rose with baby’s breath, cropped by bottom and right. Bottom left corner only a little pink and ivory gingham fabric and edge of a cream ceramic cup of milky coffee. A few (very few) loose rose petals on wood. IMPORTANT: reserve entire center 60% width AND both middle side edges EMPTY for game elements added later. Absolutely NO envelope, no paper in middle, no photos, no letters, no people, no writing, no frames, no UI. Warm, bright and airy. Luminous colors with rich rose pink accents, dreamy golden light. Detailed lovely and tactile, not photoreal. Landscape wide aspect ratio.

### Envelope

Use case: illustration-story. Single isolated game asset on fully transparent background, landscape format. Directly overhead straight-on view of one LARGE CLOSED horizontal BLUSH PINK handmade paper envelope, wide rectangular aspect ratio of envelope 1.64 : 1. Align perfectly horizontal, all four corners visible and almost filling canvas. Illustrated in exquisite romantic Japanese storybook watercolor gouache and colored pencil, realistic three-dimensional relief, beautiful paper fibers and soft warm light from upper left. Back flap faces viewer. Large triangular upper overlapping flap softly rounded at its tip with a fine inset double-line antique gold trim along its edge. At flap tip in exact center slightly below midline, glossy deep raspberry red melting sealing wax stamp, round with hand pressed raised heart symbol. Distinct deep warm pink shadows at all flap edges. Hand painted delicate tiny botanical rose and leaf flourishes along the lower left and lower right corners only, tiny flecks of gold. Leave the entire top half flap EMPTY very PALE shell pink paper, with plenty of empty space for lettering added later. Lower middle of envelope also empty. Exquisite stationery. No other objects. No writing, words, text, numbers, symbols other than the heart, no postage stamps. Not rotated. No perspective. Transparent around envelope.

### Couple

Use case: illustration-story. Sprite sheet for a romantic visual novel. TRANSPARENT background. Square canvas exactly TWO columns by TWO rows of 4 separate full-body watercolor illustrations in equal quadrants with generous clear gutters between them, nothing crosses edges. Consistent characters, adorable detailed chibi young adults with big expressive brown eyes, rosy cheeks, warm brown South Indian skin, 3 heads tall, colored pencil linework and rich watercolor texture. The woman has very long loose wavy almost black hair, tiny gold earrings, beautiful natural smile, flowing blush cream dress printed with small pink flowers and red flats. The man has thick tousled dark wavy black hair, large thin gold round eyeglasses, little mustache and trimmed short dark beard, navy and ivory striped t-shirt and jeans, brown shoes. Top LEFT only the woman alone standing 3/4 profile facing RIGHT, one foot stepping forward, smiling. Top RIGHT only the man alone smiling shyly holding a big bouquet of pink roses and white daisies with both hands. Bottom LEFT both sitting side by side, close together seen FROM BEHIND looking up at the sky, her hair falling to her waist, his striped shirt, her head leaning on his shoulder. Bottom RIGHT both facing each other, he listens attentively as she talks, both seated crosslegged, gentle. Four separate cutouts. No backgrounds, no ground, no letters, no text, no panel lines, no cast shadows. Each pose centered in its own quadrant. Do not crop any body parts.

### Room

Use case: illustration-story. Wide 3:2 landscape full bleed, high-end cozy hidden object game background. Carefully composed and highly detailed, enchanting hand-painted Japanese storybook watercolor and delicate colored pencil, soft luminous afternoon. Interior, beautiful cozy girl's bedroom reading nook full of little details, pale rose and cream quilt on bed fills bottom left, pillows, window with leafy trees and roses visible behind in left third, peach glowing fairy lights across upper wall, wooden shelves and books with a few plants upper right, cozy wood writing desk across right lower foreground, wooden floor, sunbeams, warm honey light, blush and sage palette with satisfying contrast. Leave some clear areas on flat surfaces of bench, desk, quilt, top shelf and plaster wall for game objects to be added. NO people, no teddy bears, no text, no interface, no border. Breathtaking dreamy comforting world.

### Meadow

Use case: illustration-story. Wide cinematic landscape 16:9 illustration. Exquisite watercolor and gouache hand painted romantic summer meadow at twilight with a huge magnificent old tree spreading over the RIGHT side, framing a vista, glowing amber fireflies among grass and tiny blush wildflowers. Tree trunk near right edge. Clear grassy hill in foreground with top of hill along y=72%, empty clearing near the tree to seat two people later. Beyond, a little lake reflects the last apricot rose light of a sunset, blue rolling hills and distant twinkling houses, layers of violet and periwinkle mountains, deep indigo upper night sky with luminous little stars and lavender clouds, incredibly dreamy. Softly textured picture book world. NO moon, NO people, NO animals, no text, no user interface, no borders. Wide angle. Bleed to edges.

### Trinkets

Use case: illustration-story. Landscape 4:3 TRANSPARENT sprite sheet for a cozy romantic scrapbook game. An evenly spaced 4 column by 3 row grid of TWELVE distinct small objects, each in own square. Each object centered, separate isolated on transparent ground, generous gutters between, no dividing lines, same scale. Fine detailed nostalgic watercolor with soft sepia ink outlines, realistic dreamy colors like a premium illustrated storybook. No white border. No words. Row 1 from left: a cute sitting caramel teddy bear with burgundy ribbon, a beautiful pink butterfly with wings wide spread viewed from above, a single pink cosmos blossom with stem and 2 leaves, a golden yellow crescent moon pendant. Row 2: a tiny white sealed mail envelope, a heart shaped milk chocolate with ivory drizzle, a square pink sticky note with a big red heart doodle, a small polaroid of mountain landscape. Row 3: a seated little white rabbit, a seated smiling orange kitten, a small mint green watering can, a small open book with a flower. Strict grid arrangement of 4 objects per row. No backdrop, no hands, no additional objects.
