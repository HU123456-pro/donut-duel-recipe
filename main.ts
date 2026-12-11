// Donut Duel: Recipes Go Head to Head — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Every quantity is weighed, the milk and oil temperatures are named, and the
// glaze reuses the dough's cardamom so the donut tastes designed, not
// assembled. The 2-hour freshness window is stated honestly instead of
// pretending fried dough keeps.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "Brown-Butter Cardamom Donuts (makes 12)\nDough: 500g bread flour, 60g sugar, 7g instant yeast, 10g fine salt, 1 tsp ground cardamom, 240ml warm milk (38°C), 2 eggs, 1 tsp vanilla, 60g melted butter.\n1. Whisk flour, sugar, yeast, salt and cardamom. Add milk, eggs and vanilla; knead 5 minutes. Work in the butter and knead 5 more, until smooth and elastic.\n2. Cover and rise 60–75 minutes, until doubled. Roll 1.5cm thick, cut 8cm rings with 3cm holes, rest on a floured tray 30 minutes.\n3. Fry in neutral oil at 175°C, 60–75 seconds per side, until deep golden. Drain on a rack 2 minutes.\nGlaze: brown 80g butter until it smells nutty, whisk with 200g powdered sugar, 3 tbsp milk, 1/2 tsp cardamom and a pinch of salt. Dip each warm donut once, let the glaze set 10 minutes. Best within 2 hours.";

// The sealed gate accepts only UTF-8 text of 1 to 1000 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 1000) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
