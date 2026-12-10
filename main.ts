import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Brown-Butter Vanilla Donuts (12)
Dough: 500g bread flour, 60g sugar, 7g instant yeast, 8g fine salt, 240ml warm milk (40C), 2 eggs, 60g melted butter, 1 tsp vanilla, 1/2 tsp nutmeg.
1) Whisk flour, sugar, yeast, salt. Add milk, eggs, butter, vanilla; knead 8-10 min until smooth, elastic, slightly tacky. Cover; rise 60-75 min until doubled.
2) Roll on floured counter to 1.5cm thick. Cut 8cm rings, 3cm holes. Rest scraps 10 min before re-rolling once. Place on floured parchment squares; cover, rise 30-40 min until puffy and a fingertip dent springs back slowly.
3) Heat 5cm neutral oil to 175C (350F); use a thermometer. Fry 2-3 at a time, 60-75 sec per side, until deep golden. Drain on a rack 2 min. Let oil return to 170-180C between batches; too cool = greasy, too hot = dark outside, raw inside.
Glaze: brown 50g butter 3 min until nutty; whisk with 200g powdered sugar, 3-4 tbsp milk, 1 tsp vanilla, pinch salt to a pourable ribbon. Dip warm donuts once, set 10 min. Eat same day.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
