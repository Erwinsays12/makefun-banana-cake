// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the champion recipe (winner of a 10-candidate internal
// head-to-head tournament judged on the competition rubric) to
// /output/entry.txt. Deterministic: same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SPICED BANANA CAKE
1 lb (454g) each: plain flour, soft butter, caster sugar, eggs (8), very ripe bananas (4, black-spotted).
Heat oven to 180C/350F. Grease and line a 23cm round tin.
Cream butter and sugar 4 min until pale. Beat in eggs one at a time, then mashed bananas, 1 tsp vanilla, 1 tsp cinnamon, pinch of nutmeg. Sift in flour, 2 tsp baking powder, 1 tsp bicarbonate of soda and a pinch of salt; fold until just combined.
Bake 50-60 min until a skewer comes out clean and the top springs back. Cool 15 min in the tin.
Warm spice wraps sweet banana: a golden, moist crumb smelling of an autumn bakery.
VARIATIONS: Swap half the sugar for dark brown sugar for a stickier, darker cake; or add 100g raisins soaked in hot water.
TIPS: (1) Use bananas with black skins - spice needs that deep banana base to balance. (2) Fold the flour in gently and stop early, so the crumb stays soft. (3) If the top colours fast, cover loosely with foil at 40 minutes so the middle finishes rising.`;

const outPath = process.argv[2] ?? "/output/entry.txt";
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, must be 1-1000`);
}
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${outPath}`);
