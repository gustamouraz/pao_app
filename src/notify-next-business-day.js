import { loadData } from "./data.js";
import { nextResponsibilities } from "./schedule.js";
import { sendResponsibilities } from "./notifier.js";

const dryRun = process.argv.includes("--dry-run");
const data = await loadData();
const results = await sendResponsibilities(nextResponsibilities(data), { dryRun });
console.table(results.map((item) => ({
  data: item.date,
  produto: item.product,
  colaborador: item.student?.name,
  telefone: item.student?.phone,
  status: item.status,
  motivo: item.reason || ""
})));
