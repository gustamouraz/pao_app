import path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";
import { config } from "./config.js";
import { normalizeId, normalizePhone, normalizeText, toDateKey } from "./utils.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

export async function loadData() {
  if (config.dataSource === "google_csv") {
    return loadFromGoogleCsv();
  }
  return loadFromXlsx();
}

function loadFromXlsx() {
  const workbookPath = path.resolve(projectRoot, config.xlsxPath);
  const workbook = XLSX.readFile(workbookPath, { cellDates: true });
  return buildModel({
    aluno: sheetToJson(workbook, "Aluno"),
    aula: sheetToJson(workbook, "Aula"),
    chamada: sheetToJson(workbook, "Chamada")
  });
}

async function loadFromGoogleCsv() {
  const required = [
    ["GOOGLE_CSV_ALUNO_URL", config.googleCsv.alunoUrl],
    ["GOOGLE_CSV_AULA_URL", config.googleCsv.aulaUrl],
    ["GOOGLE_CSV_CHAMADA_URL", config.googleCsv.chamadaUrl]
  ];
  const missing = required.filter(([, value]) => !value).map(([key]) => key);
  if (missing.length) {
    throw new Error(`Configure as URLs CSV da Google Sheet: ${missing.join(", ")}`);
  }

  const [aluno, aula, chamada] = await Promise.all([
    fetchCsv(config.googleCsv.alunoUrl),
    fetchCsv(config.googleCsv.aulaUrl),
    fetchCsv(config.googleCsv.chamadaUrl)
  ]);
  return buildModel({ aluno, aula, chamada });
}

function sheetToJson(workbook, sheetName) {
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) throw new Error(`Aba nao encontrada no XLSX: ${sheetName}`);
  return XLSX.utils.sheet_to_json(sheet, { defval: "", raw: true });
}

async function fetchCsv(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Falha ao buscar CSV ${url}: HTTP ${response.status}`);
  }
  const text = await response.text();
  return XLSX.utils.sheet_to_json(XLSX.read(text, { type: "string" }).Sheets.Sheet1, { defval: "" });
}

function buildModel(raw) {
  const students = raw.aluno
    .filter((row) => normalizeId(row.IdAluno))
    .map((row) => ({
      id: normalizeId(row.IdAluno),
      name: String(row.Nome || "").trim(),
      ra: normalizeId(row.RA),
      classId: normalizeId(row.Turma),
      order: Number(row.Ordem || 0),
      photo: String(row.Foto || "").trim(),
      email: String(row["E-mail"] || "").trim(),
      active: row["Ativo?"] === true || normalizeText(row["Ativo?"]) === "true" || normalizeText(row["Ativo?"]) === "sim",
      phoneRaw: row.Telefone,
      phone: normalizePhone(row.Telefone)
    }));

  const studentById = new Map(students.map((student) => [student.id, student]));
  const classes = raw.aula
    .filter((row) => normalizeId(row.IdAula) && toDateKey(row.TempoInicio))
    .map((row) => {
      const studentId = normalizeId(row.Aluno);
      return {
        id: normalizeId(row.IdAula),
        date: toDateKey(row.TempoInicio),
        endDate: toDateKey(row.TempoFim),
        studentId,
        student: studentById.get(studentId) || null,
        details: String(row.Detalhes || "").trim(),
        triggerStatus: String(row.StatusChamada || "").trim()
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const calls = raw.chamada
    .filter((row) => normalizeId(row.IdChamada))
    .map((row) => {
      const studentId = normalizeId(row.Aluno);
      return {
        id: normalizeId(row.IdChamada),
        date: toDateKey(row.Data),
        classId: normalizeId(row.Aula),
        studentId,
        student: studentById.get(studentId) || null,
        present: String(row.Presenca || "").trim(),
        product: String(row.Produto || "").trim(),
        productKey: normalizeText(row.Produto)
      };
    });

  return { students, studentById, classes, calls };
}
