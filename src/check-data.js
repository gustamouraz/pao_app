import { loadData } from "./data.js";
import { nextResponsibilities } from "./schedule.js";

const data = await loadData();
const classIds = new Map();
const duplicatedClasses = [];
for (const item of data.classes) {
  if (classIds.has(item.id)) duplicatedClasses.push(item);
  classIds.set(item.id, item);
}

console.log("Resumo");
console.table([{
  colaboradores: data.students.length,
  ativosNaEscala: data.students.filter((student) => student.active && student.order > 0).length,
  aulas: data.classes.length,
  chamadas: data.calls.length,
  chavesAulaDuplicadas: duplicatedClasses.length
}]);

console.log("Proximas responsabilidades");
console.table(nextResponsibilities(data).map((item) => ({
  data: item.date,
  dia: item.weekday,
  produto: item.product,
  colaborador: item.student?.name,
  telefone: item.student?.phone || "sem telefone"
})));

if (duplicatedClasses.length) {
  console.log("Aulas com IdAula duplicado");
  console.table(duplicatedClasses.map((item) => ({
    id: item.id,
    data: item.date,
    colaborador: item.student?.name
  })));
}
