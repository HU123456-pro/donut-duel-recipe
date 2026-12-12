import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: exact gram amounts, temperatures and timings throughout,
// because a duel recipe must be cookable tonight by a beginner.
// Craft note: brown butter in the glaze is the signature — nutty depth
// against a pillowy yeasted ring, no special equipment needed.
// Craft note: keep the whole recipe tight enough to read at a glance.
const entry = `Brown-Butter Vanilla Donuts (makes 12)

Dough: 420g bread flour, 50g sugar, 7g instant yeast, 5g fine salt, 180ml warm milk (38°C), 2 eggs, 60g melted butter, 1 tsp vanilla.
Glaze: 180g powdered sugar, 60g butter browned until amber and nutty, 3 tbsp milk, 1 tsp vanilla, pinch of salt.

1. Mix flour, sugar, yeast and salt. Add milk, eggs, butter and vanilla; knead 8 minutes until smooth and elastic. Cover and rise 60–75 minutes, until doubled.
2. Roll to 1.2cm thick. Cut 8cm rings with 3cm holes; place on floured parchment, cover, rest 30 minutes until puffy.
3. Heat 5cm neutral oil to 175°C. Fry 2–3 at a time, 60–75 seconds per side, until deep golden. Drain on a rack 2 minutes.
4. Whisk glaze until glossy and pourable. Dip each warm donut once, let excess drip off, set 10 minutes.

Eat within 2 hours, still faintly warm: crisp edges, pillowy centre, brown-butter shine.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n", "utf8");
console.log(entry);
