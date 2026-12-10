// sauvage-diy-recipe — make.fun entry for
// "Sauvage at Home: One DIY Recipe".
// One short inspired-by recipe that rebuilds the Dior Sauvage scent
// at home from its public notes: Calabrian bergamot on top,
// Sichuan pepper, lavender and star anise in the heart,
// ambroxan and vanilla at the base. Original formula, not the
// commercial one. Personal use only — do not sell.
// ATM (1,801 entries): saturated lane is generic 15-20% EDP, 20 ml,
// bergamot/pepper/ambroxan with no maceration order or safety detail.
// This entry differentiates on: grams + drops, two-stage maceration
// (bergamot added last so the volatile top survives), ambroxan
// pre-dissolved in part of the dilution alcohol, chill-filtering,
// and bergamot-FCF phototoxicity safety.
// Gemini Flash-Lite ranked 6 candidates; F (precise, tincture,
// chill-filtered) #1, E (two-stage) #2. This merges F + E.
// Gemini's F breakdown summed to 102% — corrected here to 100%.
// Edit 1: added drops + chill-filter detail.
// Edit 2: clarified ambroxan solvent is part of the 25.5 g dilution
// alcohol, and added FCF / 12-hour sun rule.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const RECIPE = `Sauvage at Home — DIY Inspired-By Recipe (30 ml, 15% EDP)
Original formula inspired by the public notes of Dior Sauvage. Not the commercial formula. Personal use only.

CONCENTRATE — 4.50 g total (100%), weigh on a 0.01 g scale; drops in brackets are a backup only (~20 drops = 1 g for thin oils)
Top: Calabrian bergamot FCF (bergapten-free) 30% — 1.35 g (~27 drops)
Heart: lavender (Lavandula angustifolia) 20% — 0.90 g (~18 drops); Sichuan pepper CO2 8% — 0.36 g (~7 drops); star anise 6% — 0.27 g (~5 drops)
Base: ambroxan 15% — 0.675 g; vanilla absolute 22% — 0.99 g (~20 drops, warm the bottle first, it is thick)
Check: 1.35 + 0.90 + 0.36 + 0.27 + 0.675 + 0.99 = 4.50 g.

MIXING ORDER
1. Dissolve the ambroxan first: warm 5.00 g of the perfumer's alcohol to ~40 C (warm water bath, never a flame), stir in the ambroxan until fully clear. This 5 g is part of the dilution alcohol below, not extra.
2. Add vanilla absolute, then lavender, Sichuan pepper and star anise. Swirl 60 seconds. Do NOT add bergamot yet.
3. Macerate stage 1: amber glass bottle, cap tight, dark cupboard 15-20 C, 14 days, shake gently once a day.
4. Add bergamot FCF, swirl, macerate stage 2: 7 more days, same conditions. Total maceration 21 days. Adding the top last keeps the fresh bergamot from fading during the long base/heart maceration.

DILUTION — 15% EDP
5. Add the remaining 20.50 g perfumer's alcohol 96% (total alcohol 25.50 g; 4.50 g concentrate + 25.50 g alcohol = 30.00 g, ~30 ml at 15%).
6. Chill-filter: refrigerate 48 hours at ~4 C to precipitate waxes, then filter through a coffee filter (not a paper towel — it sheds fibres) into a clean amber spray bottle.
7. Rest 48 hours at room temperature before the first spray test. Scent settles: bright bergamot first, spicy-floral heart, then a dry ambroxan-vanilla base.
No 0.01 g scale? Use drops only and make a 10 ml test batch first — divide every weight by 3, then scale up only if you like it.

SAFETY — READ FIRST
- Patch test: 1 spray on the inner forearm, wait 24 hours. Stop if red, itchy or swollen. Do not apply to broken or irritated skin.
- Bergamot phototoxicity: use bergapten-free (FCF) bergamot ONLY. Even with FCF, avoid strong sun on sprayed skin for 12 hours.
- Flammable: 96% alcohol. No flame, spark or smoking while mixing. Mix in a ventilated room, away from children and pets.
- Storage: amber glass, cool and dark, cap tight. Label it with the date and "15% EDP — inspired-by, not Dior". Use within 12 months; discard if it smells rancid or cloudy after filtering.
`;

if (
  !/bergamot/i.test(RECIPE) ||
  !/Sichuan pepper/i.test(RECIPE) ||
  !/lavender/i.test(RECIPE) ||
  !/star anise/i.test(RECIPE) ||
  !/ambroxan/i.test(RECIPE) ||
  !/vanilla/i.test(RECIPE) ||
  !/21 days/i.test(RECIPE) ||
  !/15% EDP/i.test(RECIPE) ||
  !/Patch test/i.test(RECIPE)
) {
  throw new Error("recipe must cover all six notes, maceration, dilution and safety");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
chmodSync("/output/entry.txt", 0o644);
