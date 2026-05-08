import express from "express";
import cron from "node-cron";
import { config } from "./config.js";
import { loadData } from "./data.js";
import { buildAgenda, nextResponsibilities, responsibilitiesForDate } from "./schedule.js";
import { sendResponsibilities } from "./notifier.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.get("/api/health", async (_req, res, next) => {
  try {
    const data = await loadData();
    res.json({ ok: true, source: config.dataSource, students: data.students.length, classes: data.classes.length });
  } catch (error) {
    next(error);
  }
});

app.get("/api/agenda", async (_req, res, next) => {
  try {
    const data = await loadData();
    res.json(buildAgenda(data));
  } catch (error) {
    next(error);
  }
});

app.get("/api/responsibilities/next", async (_req, res, next) => {
  try {
    const data = await loadData();
    res.json(nextResponsibilities(data));
  } catch (error) {
    next(error);
  }
});

app.get("/api/responsibilities/:date", async (req, res, next) => {
  try {
    const data = await loadData();
    res.json(responsibilitiesForDate(data, req.params.date));
  } catch (error) {
    next(error);
  }
});

app.post("/api/notify/next", async (req, res, next) => {
  try {
    const data = await loadData();
    const results = await sendResponsibilities(nextResponsibilities(data), { dryRun: Boolean(req.body?.dryRun) });
    res.json({ results });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: error.message });
});

if (config.notify.enabled) {
  cron.schedule(config.notify.cron, async () => {
    try {
      const data = await loadData();
      const results = await sendResponsibilities(nextResponsibilities(data));
      console.log("Notificacoes:", results.map((item) => `${item.product}:${item.student?.name}:${item.status}`).join(", "));
    } catch (error) {
      console.error("Falha na rotina de notificacao:", error);
    }
  }, { timezone: config.timezone });
}

app.listen(config.port, () => {
  console.log(`Pão app em http://localhost:${config.port}`);
  console.log(`Fonte de dados: ${config.dataSource}`);
});
