import * as fs from "node:fs";
import * as path from "node:path";

const pitch = "Friday, post-training: bake tonight — whole 1kg pizza, family table, last slice=trophy fight. Charred crust, bubbling sauce edges, long mozzarella pull, juicy chicken, no cheat meal. Protein in (): 230g bread flour (30g), 50g vital wheat gluten (37g), 80g Greek yogurt (8g), 50g egg white (5g), 90g water, 5g yeast, 5g salt; 200g cooked chicken breast (62g), 150g mozzarella (33g), 30g parmesan (11g), 100g passata (1g), 10g peppers/onion. One tray, home oven, supermarket buys; 1h rest, 10 min bake, high heat. 1000g, 187g protein (~23g/slice x8): pizza night, weekly protein target, zero guilt.";

if (pitch.length < 1 || pitch.length > 600) {
  throw new Error(`pitch length out of range: ${pitch.length}`);
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, pitch, "utf8");
console.log(`wrote entry.txt: ${pitch.length} characters, ${Buffer.byteLength(pitch, "utf8")} bytes`);
