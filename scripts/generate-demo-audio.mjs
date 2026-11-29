import fs from "node:fs";
import path from "node:path";
import { DEMO_SCRIPT } from "../lib/demoScript.ts";

const KEY = process.env.ELEVENLABS_API_KEY;
const VOICES = {
  agent: process.env.VOICE_AGENT,
  customer: process.env.VOICE_CUSTOMER,
};

if (!KEY || !VOICES.agent || !VOICES.customer) {
  console.error("ELEVENLABS_API_KEY, VOICE_AGENT, VOICE_CUSTOMER teeno .env.local me chahiye");
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public", "demo");
fs.mkdirSync(outDir, { recursive: true });

for (const line of DEMO_SCRIPT) {
  const file = path.join(outDir, `${line.id}.mp3`);
  if (fs.existsSync(file)) {
    console.log("skip", line.id);
    continue;
  }

  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICES[line.speaker]}`,
    {
      method: "POST",
      headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ text: line.text, model_id: "eleven_multilingual_v2" }),
    }
  );
  if (!res.ok) throw new Error(`${line.id}: ${res.status} ${await res.text()}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log("saved", line.id);
}
console.log("Done!");