import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// v3 (final): v2 was legal at 988 chars but weak on criterion 3 (delicious
// to imagine) — no colour or aroma cue anywhere. Step 6 now reads "until
// golden and a skewer comes out clean": adds the golden colour cue, keeps one
// hard doneness sign, and the 50-min centre-set tip still covers even rise.
// Step 7 sharpened to "turn out onto a rack" — a clearer beginner
// instruction (criterion 2) than "then on a rack". Net: 985 chars.
const ENTRY = `ONE-POUND BANANA CAKE
Flour 1 lb (454 g), butter 1 lb (454 g), sugar 1 lb (454 g), eggs 1 lb (454 g, about 9), very ripe bananas 1 lb (454 g, about 4), 2 tsp baking powder, 1 tsp baking soda, 1 tsp salt, 2 tsp vanilla.
1. Heat oven to 175°C (350°F). Grease and line a 23 cm tin.
2. Cream butter and sugar 4 min until pale and fluffy.
3. Beat in eggs one at a time, then vanilla.
4. Mash bananas until almost smooth.
5. Fold in flour, baking powder, soda and salt, then bananas, until just combined.
6. Bake 55-60 min until golden and a skewer comes out clean.
7. Cool in the tin 15 min, then turn out onto a rack.
VARIATIONS: (1) Chocolate swirl: fold in 100 g melted dark chocolate before baking. (2) Walnut crumble: scatter 80 g chopped walnuts and 2 tbsp brown sugar on top.
TIPS: (1) Use black-spotted, soft bananas — riper means stronger flavour. (2) Stop mixing when no flour streaks show — overmixing dries the crumb. (3) Check at 50 min: the centre must be set, not just the edges.`;

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

const back = readFileSync(OUTPUT_PATH, "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: written bytes do not match entry text");
}

console.log(`wrote ${OUTPUT_PATH} (${ENTRY.length} chars)`);
