import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT || 3333),
  timezone: process.env.TIMEZONE || "America/Cuiaba",
  dataSource: process.env.DATA_SOURCE || "xlsx",
  xlsxPath: process.env.XLSX_PATH || "../Aluno_ATUAL.xlsx",
  googleCsv: {
    alunoUrl: process.env.GOOGLE_CSV_ALUNO_URL || "",
    aulaUrl: process.env.GOOGLE_CSV_AULA_URL || "",
    chamadaUrl: process.env.GOOGLE_CSV_CHAMADA_URL || ""
  },
  notify: {
    enabled: String(process.env.NOTIFY_ENABLED || "false").toLowerCase() === "true",
    cron: process.env.NOTIFY_CRON || "0 18 * * *",
    onWeekends: String(process.env.NOTIFY_ON_WEEKENDS || "false").toLowerCase() === "true"
  },
  evolution: {
    baseUrl: (process.env.EVOLUTION_BASE_URL || "http://localhost:8080").replace(/\/+$/, ""),
    apiKey: process.env.EVOLUTION_API_KEY || "",
    instance: process.env.EVOLUTION_INSTANCE || "65999194067"
  },
  rules: {
    paoDeQueijoFridayStudentId: String(process.env.PAO_DE_QUEIJO_FRIDAY_STUDENT_ID || "66430"),
    paoDeQueijoFridayEnabled: String(process.env.PAO_DE_QUEIJO_FRIDAY_ENABLED || "true").toLowerCase() === "true"
  }
};
