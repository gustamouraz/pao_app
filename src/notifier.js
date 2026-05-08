import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logPath = path.resolve(__dirname, "..", "data", "notification-log.json");

export async function sendResponsibilities(responsibilities, { dryRun = false } = {}) {
  const log = await readLog();
  const results = [];

  for (const item of responsibilities) {
    const phone = item.student?.phone || "";
    if (!phone) {
      results.push({ ...item, status: "skipped", reason: "telefone vazio ou invalido" });
      continue;
    }
    if (log[item.key]) {
      results.push({ ...item, status: "skipped", reason: "ja enviado anteriormente" });
      continue;
    }
    if (dryRun) {
      results.push({ ...item, status: "dry-run", number: phone });
      continue;
    }

    await sendEvolutionText(phone, item.message);
    log[item.key] = new Date().toISOString();
    results.push({ ...item, status: "sent", number: phone });
  }

  if (!dryRun) await writeLog(log);
  return results;
}

async function sendEvolutionText(number, text) {
  if (!config.evolution.apiKey) {
    throw new Error("Configure EVOLUTION_API_KEY no .env");
  }
  const url = `${config.evolution.baseUrl}/message/sendText/${encodeURIComponent(config.evolution.instance)}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: config.evolution.apiKey
    },
    body: JSON.stringify({
      number,
      text,
      delay: 1200,
      linkPreview: false
    })
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Evolution API HTTP ${response.status}: ${body}`);
  }
}

async function readLog() {
  try {
    return JSON.parse(await fs.readFile(logPath, "utf8"));
  } catch {
    return {};
  }
}

async function writeLog(log) {
  await fs.mkdir(path.dirname(logPath), { recursive: true });
  await fs.writeFile(logPath, JSON.stringify(log, null, 2));
}
