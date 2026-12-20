// "Hostage Negotiation" — the dog, the vacuum, and a ransom
// demand denominated in cheese. Lowercase, because paws.
import { createWriteStream, mkdirSync } from "node:fs";
import { join } from "node:path";

const dispatches: Record<string, string> = {
  sighting: "the vacuum looked at me again.",
  position: "i am behind the couch.",
  demand: "bring cheese. do not negotiate with it.",
};
const message = Object.values(dispatches).join(" ");

if (message.length > 160) {
  throw new Error(`dispatch too long at ${message.length} chars`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const stream = createWriteStream(join(out, "entry.txt"), "utf8");
stream.end(message);
console.log(`entry.txt written (${message.length} chars)`);
