// One Pan, One Perfect Omelette — make.fun entry.
// Deterministic: writes the same fixed recipe text to /output/entry.txt
// on every run. No network, no randomness, no input files.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `One Pan, One Perfect Omelette

Butter hisses, eggs sigh, and ninety seconds later breakfast tastes like Paris.

Ingredients (serves 1): 3 large eggs, 1 tbsp cold water, 1/4 tsp fine salt, pinch of white pepper, 15 g unsalted butter, 30 g grated Gruyere, 1 tbsp chives.

1. Whisk eggs, water, salt and pepper 20 seconds until blended; streaks are fine.
2. Melt butter in a 20 cm nonstick pan over medium heat (160 C) until foaming, 45 seconds; swirl.
3. Pour in the eggs. Stir gently 20 seconds, then leave to set 30 seconds.
4. Scatter cheese and chives on one half. Tilt the pan, fold over, slide onto a warm plate.

Variations: Mushroom-Swiss - use 30 g Swiss and 40 g sauteed mushrooms instead of Gruyere. Smoked salmon - 30 g salmon and 1 tsp dill after folding.

Tips: 1) Cold water makes steam, so eggs puff instead of drying out. 2) Take the pan off the heat while the top glistens; it finishes on the plate. 3) Never brown butter past pale gold, or the eggs taste bitter.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// Gate: the entry must be UTF-8 text of 1 to 1000 characters.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-1000 character gate`);
}
mkdirSync(outDir, { recursive: true });
// Clear only the CONTENTS of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} characters)`);
