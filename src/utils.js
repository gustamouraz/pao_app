export function normalizeId(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return String(Math.trunc(value));
  return String(value).trim();
}

export function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function normalizePhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (!digits || /^0+$/.test(digits) || digits.length < 10) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}

export function toDateKey(value) {
  if (!value) return "";
  if (value instanceof Date) return formatDateKey(value);
  if (typeof value === "number") {
    const epoch = new Date(Date.UTC(1899, 11, 30));
    epoch.setUTCDate(epoch.getUTCDate() + Math.trunc(value));
    return formatDateKey(epoch);
  }

  const text = String(value).trim();
  let match = text.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})/);
  if (match) {
    return `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}`;
  }

  match = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})/);
  if (match) {
    const year = match[3].length === 2 ? `20${match[3]}` : match[3];
    return `${year}-${match[2].padStart(2, "0")}-${match[1].padStart(2, "0")}`;
  }

  return "";
}

export function formatDateKey(date) {
  const year = date.getUTCFullYear ? date.getUTCFullYear() : date.getFullYear();
  const month = String((date.getUTCMonth ? date.getUTCMonth() : date.getMonth()) + 1).padStart(2, "0");
  const day = String(date.getUTCDate ? date.getUTCDate() : date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey) {
  const [year, month, day] = String(dateKey).split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function addDays(date, days) {
  const copy = new Date(date);
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

export function isBusinessDay(date) {
  const day = date.getUTCDay();
  return day >= 1 && day <= 5;
}

export function nextBusinessDay(fromDate = new Date()) {
  let cursor = addDays(new Date(Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate())), 1);
  while (!isBusinessDay(cursor)) {
    cursor = addDays(cursor, 1);
  }
  return cursor;
}

export function todayKey() {
  const now = new Date();
  return formatDateKey(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function weekdayName(dateKey) {
  const names = ["domingo", "segunda-feira", "terca-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sabado"];
  return names[parseDateKey(dateKey).getUTCDay()];
}
