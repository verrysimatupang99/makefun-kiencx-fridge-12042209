import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `Sweet-Pea Shakshuka with Golden Bread Rafts
One-pan eggs in garlicky peas: 10 min, ~49g protein.

Ingredients for 1:
60g day-old bread, torn
15g butter
1 small garlic clove, grated
200g frozen peas
75ml boiling water
1/2 tsp salt
1/4 tsp each black pepper and chilli flakes
3 large eggs
25g grated mature cheddar
100g thick Greek yogurt

1. Mix yogurt, chilli and a pinch of salt. Melt half the butter in a large frying pan over medium-high; fry bread 3 min, turning, until deep golden and crisp. Remove.
2. Add remaining butter and garlic; cook 30 sec. Add peas, water, 1/4 tsp salt and pepper. Boil 3 min, crushing a third with a fork into a rough green sauce.
3. Lower heat to medium-low. Make 3 hollows; crack in the eggs, add the remaining salt and rain cheddar around them. Cover (a baking tray works) for 3 min, until whites are opaque and yolks wobble.
4. Spoon on cool chilli yogurt; scatter crisp bread. Eat from the pan.

Protein ~49g: eggs 19g, peas 10g, yogurt 9g, bread/cheese 11g.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
