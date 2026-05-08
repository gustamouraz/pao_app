import { config } from "./config.js";
import { formatDateKey, nextBusinessDay, parseDateKey, weekdayName } from "./utils.js";

export function buildAgenda(data) {
  const activeQueue = data.students
    .filter((student) => student.active && student.order > 0)
    .sort((a, b) => a.order - b.order);

  const today = formatDateKey(new Date());
  const nextDate = formatDateKey(nextBusinessDay(new Date()));

  return {
    today,
    nextDate,
    activeQueue,
    upcoming: data.classes
      .filter((item) => item.date >= today)
      .slice(0, 15)
      .map((item) => decorateClass(item, data)),
    recentCalls: data.calls
      .filter((item) => item.productKey === "pao")
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 15)
  };
}

export function responsibilitiesForDate(data, dateKey) {
  const items = [];
  const breadClass = data.classes.find((item) => item.date === dateKey);
  if (breadClass) {
    items.push({
      key: `pao:${dateKey}:${breadClass.studentId}`,
      date: dateKey,
      weekday: weekdayName(dateKey),
      product: "Pão",
      type: "scale",
      student: breadClass.student,
      classId: breadClass.id,
      message: buildMessage("pao", breadClass.student, dateKey)
    });
  }

  const day = parseDateKey(dateKey).getUTCDay();
  if (config.rules.paoDeQueijoFridayEnabled && day === 5) {
    const student = data.studentById.get(config.rules.paoDeQueijoFridayStudentId);
    if (student) {
      items.push({
        key: `pao-de-queijo:${dateKey}:${student.id}`,
        date: dateKey,
        weekday: weekdayName(dateKey),
        product: "Pão de Queijo",
        type: "fixed-friday",
        student,
        classId: "",
        message: buildMessage("pao-de-queijo", student, dateKey)
      });
    }
  }

  return items;
}

export function nextResponsibilities(data) {
  const dateKey = formatDateKey(nextBusinessDay(new Date()));
  return responsibilitiesForDate(data, dateKey);
}

function decorateClass(item, data) {
  const breadCalls = data.calls.filter((call) => call.classId === item.id && call.productKey === "pao");
  return {
    ...item,
    weekday: weekdayName(item.date),
    breadCalls
  };
}

function buildMessage(kind, student, dateKey) {
  const [year, month, day] = dateKey.split("-");
  const displayDate = `${day}/${month}/${year}`;
  const name = student?.name ? `, ${student.name}` : "";
  if (kind === "pao-de-queijo") {
    return `Oi${name}! Lembrete: sexta-feira util (${displayDate}) e dia de levar o pao de queijo. Obrigado!`;
  }
  return `Oi${name}! Lembrete: no proximo dia util (${displayDate}) e sua vez de levar o pao. Obrigado!`;
}
