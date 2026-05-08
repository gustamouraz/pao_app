const appShell = document.querySelector("#appShell");
const authGate = document.querySelector("#authGate");
const authMessage = document.querySelector("#authMessage");
const loginForm = document.querySelector("#loginForm");
const loginUsername = document.querySelector("#loginUsername");
const loginPassword = document.querySelector("#loginPassword");
const bootstrapForm = document.querySelector("#bootstrapForm");
const bootstrapName = document.querySelector("#bootstrapName");
const bootstrapUsername = document.querySelector("#bootstrapUsername");
const bootstrapPassword = document.querySelector("#bootstrapPassword");
const switchAuthMode = document.querySelector("#switchAuthMode");
const source = document.querySelector("#source");
const sessionUser = document.querySelector("#sessionUser");
const sessionRole = document.querySelector("#sessionRole");
const logout = document.querySelector("#logout");
const todayBox = document.querySelector("#today");
const upcoming = document.querySelector("#upcoming");
const queue = document.querySelector("#queue");
const refresh = document.querySelector("#refresh");
const holidayForm = document.querySelector("#holidayForm");
const holidayDate = document.querySelector("#holidayDate");
const holidayName = document.querySelector("#holidayName");
const holidays = document.querySelector("#holidays");
const vacationForm = document.querySelector("#vacationForm");
const vacationStudent = document.querySelector("#vacationStudent");
const vacationStart = document.querySelector("#vacationStart");
const vacationEnd = document.querySelector("#vacationEnd");
const vacationNotes = document.querySelector("#vacationNotes");
const vacations = document.querySelector("#vacations");
const history = document.querySelector("#history");
const calendar = document.querySelector("#calendar");
const calendarTitle = document.querySelector("#calendarTitle");
const prevMonth = document.querySelector("#prevMonth");
const nextMonth = document.querySelector("#nextMonth");
const dayDialog = document.querySelector("#dayDialog");
const dayDialogTitle = document.querySelector("#dayDialogTitle");
const dayDialogBody = document.querySelector("#dayDialogBody");
const closeDayDialog = document.querySelector("#closeDayDialog");
const newStudent = document.querySelector("#newStudent");
const studentDialog = document.querySelector("#studentDialog");
const studentForm = document.querySelector("#studentForm");
const closeStudentDialog = document.querySelector("#closeStudentDialog");
const studentDialogTitle = document.querySelector("#studentDialogTitle");
const studentId = document.querySelector("#studentId");
const studentName = document.querySelector("#studentName");
const studentOrder = document.querySelector("#studentOrder");
const studentEmail = document.querySelector("#studentEmail");
const studentPhone = document.querySelector("#studentPhone");
const studentPhoto = document.querySelector("#studentPhoto");
const studentPhotoFile = document.querySelector("#studentPhotoFile");
const studentPhotoPreview = document.querySelector("#studentPhotoPreview");
const studentPhotoPath = document.querySelector("#studentPhotoPath");
const replaceStudentPhoto = document.querySelector("#replaceStudentPhoto");
const studentActive = document.querySelector("#studentActive");
const fluidMenu = document.querySelector(".fluid-menu");
const menuToggle = document.querySelector("#menuToggle");
const menuCurrentLabel = document.querySelector("#menuCurrentLabel");
const usersTab = document.querySelector('[data-view="usersView"]');
const usersView = document.querySelector("#usersView");
const users = document.querySelector("#users");
const newUser = document.querySelector("#newUser");
const userDialog = document.querySelector("#userDialog");
const userDialogTitle = document.querySelector("#userDialogTitle");
const userForm = document.querySelector("#userForm");
const closeUserDialog = document.querySelector("#closeUserDialog");
const userId = document.querySelector("#userId");
const userName = document.querySelector("#userName");
const userUsername = document.querySelector("#userUsername");
const userPassword = document.querySelector("#userPassword");
const userRole = document.querySelector("#userRole");
const deleteUser = document.querySelector("#deleteUser");
const loadingOverlay = document.querySelector("#loadingOverlay");
let calendarCursor = new Date();
let queueItems = [];
let loadingCount = 0;
let studentOptions = [];
let productOptions = [];
let userOptions = [];
let currentUser = null;
let bootstrapRequired = false;
let canEdit = false;
let canManageUsers = false;
let authMode = "login";

loginForm.addEventListener("submit", login);
bootstrapForm.addEventListener("submit", bootstrapAdmin);
refresh.addEventListener("click", load);
holidayForm.addEventListener("submit", saveHoliday);
vacationForm.addEventListener("submit", saveVacation);
prevMonth.addEventListener("click", () => moveMonth(-1));
nextMonth.addEventListener("click", () => moveMonth(1));
closeDayDialog.addEventListener("click", () => dayDialog.close());
newStudent.addEventListener("click", () => openStudentDialog());
closeStudentDialog.addEventListener("click", () => studentDialog.close());
studentForm.addEventListener("submit", saveStudent);
replaceStudentPhoto.addEventListener("click", () => studentPhotoFile.click());
studentPhotoFile.addEventListener("change", previewSelectedPhoto);
logout.addEventListener("click", logoutSession);
switchAuthMode.addEventListener("click", toggleAuthMode);
newUser.addEventListener("click", () => openUserDialog());
closeUserDialog.addEventListener("click", () => userDialog.close());
userForm.addEventListener("submit", saveUser);
deleteUser.addEventListener("click", removeUser);
document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});
if (menuToggle && fluidMenu) {
  menuToggle.addEventListener("click", toggleFluidMenu);
  document.addEventListener("click", (event) => {
    if (!fluidMenu.contains(event.target)) {
      setFluidMenuExpanded(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setFluidMenuExpanded(false);
    }
  });
}
start();

async function start() {
  await refreshAuth();
}

async function refreshAuth() {
  const response = await fetch("/api/auth/status", { credentials: "same-origin" });
  const status = response.ok ? await response.json() : { authenticated: false, bootstrapRequired: false };
  bootstrapRequired = Boolean(status.bootstrapRequired);
  if (status.authenticated) {
    currentUser = status.user;
    canEdit = Boolean(currentUser?.canEdit);
    canManageUsers = Boolean(currentUser?.canManageUsers);
    sessionUser.textContent = currentUser?.name || currentUser?.username || "Usuario";
    sessionRole.textContent = roleLabel(currentUser?.role);
    appShell.hidden = false;
    hideAuthGate();
    applyPermissions();
    await load();
    return;
  }
  currentUser = null;
  canEdit = false;
  canManageUsers = false;
  sessionUser.textContent = "Visitante";
  sessionRole.textContent = "";
  appShell.hidden = true;
  showAuthGate(bootstrapRequired ? "bootstrap" : "login");
}

function showAuthGate(mode) {
  authGate.hidden = false;
  authMode = mode || authMode || "login";
  const bootstrap = authMode === "bootstrap";
  loginForm.hidden = bootstrap;
  bootstrapForm.hidden = !bootstrap;
  switchAuthMode.hidden = bootstrapRequired;
  authMessage.textContent = bootstrap
    ? "Nao existe usuario cadastrado. Crie o primeiro administrador para liberar o acesso."
    : "Entre com seu usuario e senha para acessar a plataforma.";
  switchAuthMode.textContent = bootstrap ? "Voltar ao login" : "Criar primeiro usuario";
}

function hideAuthGate() {
  authGate.hidden = true;
}

function applyPermissions() {
  document.body.dataset.canEdit = canEdit ? "true" : "false";
  document.body.dataset.canManageUsers = canManageUsers ? "true" : "false";
  newStudent.hidden = !canEdit;
  holidayForm.hidden = !canEdit;
  vacationForm.hidden = !canEdit;
  usersTab.hidden = !canManageUsers;
  usersView.hidden = !canManageUsers;
}

async function load() {
  if (!currentUser) return;
  return withLoading(async () => {
    source.textContent = "Atualizando...";
    const [health, agenda, todayItems, historyItems, calendarData, userList] = await Promise.all([
      apiGetJson("/api/health"),
      apiGetJson("/api/agenda"),
      apiGetJson("/api/today"),
      apiGetJson("/api/history"),
      apiGetJson(`/api/calendar?year=${calendarCursor.getFullYear()}&month=${calendarCursor.getMonth() + 1}`),
      canManageUsers ? apiGetJson("/api/users") : Promise.resolve([])
    ]);

    source.textContent = `Fonte: ${health.source} | ${health.students} colaboradores | ${health.classes} dias planejados`;
    studentOptions = agenda.activeQueue || [];
    productOptions = agenda.products || [];
    userOptions = userList || [];
    vacationStudent.innerHTML = `<option value="">Colaborador</option>${studentOptions.map((student) => `<option value="${student.id}">${student.name}${student.active ? "" : " (Inativo)"}</option>`).join("")}`;
    renderToday(todayItems);
    renderUpcoming(agenda.upcoming);
    renderQueue(agenda.activeQueue);
    renderHolidays(agenda.holidays || []);
    renderVacations(agenda.vacations || []);
    renderHistory(historyItems);
    renderCalendar(calendarData);
    renderUsers(userList || []);
  });
}

function roleLabel(role) {
  if (role === "admin") return "Administrador";
  if (role === "editor") return "Pode alterar";
  return "Somente visualizar";
}

async function apiGetJson(url, options = {}) {
  const response = await fetch(url, { credentials: "same-origin", ...options });
  if (response.status === 401) {
    await handleAuthFailure();
    throw new Error("Nao autenticado");
  }
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function apiPostJson(url, body, options = {}) {
  const response = await fetch(url, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    body: JSON.stringify(body),
    ...options
  });
  if (response.status === 401) {
    await handleAuthFailure();
    throw new Error("Nao autenticado");
  }
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function apiDelete(url, options = {}) {
  const response = await fetch(url, { method: "DELETE", credentials: "same-origin", ...options });
  if (response.status === 401) {
    await handleAuthFailure();
    throw new Error("Nao autenticado");
  }
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

async function handleAuthFailure() {
  currentUser = null;
  canEdit = false;
  canManageUsers = false;
  appShell.hidden = true;
  showAuthGate(bootstrapRequired ? "bootstrap" : "login");
}

async function login(event) {
  event.preventDefault();
  await withLoading(async () => {
    await apiPostJson("/api/login", {
      username: loginUsername.value,
      password: loginPassword.value
    });
    loginForm.reset();
    await refreshAuth();
  });
}

async function bootstrapAdmin(event) {
  event.preventDefault();
  await withLoading(async () => {
    await apiPostJson("/api/bootstrap-admin", {
      name: bootstrapName.value,
      username: bootstrapUsername.value,
      password: bootstrapPassword.value
    });
    bootstrapForm.reset();
    await refreshAuth();
  });
}

async function logoutSession() {
  await withLoading(async () => {
    await apiPostJson("/api/logout", {});
    currentUser = null;
    canEdit = false;
    canManageUsers = false;
    sessionUser.textContent = "Visitante";
    sessionRole.textContent = "";
    showAuthGate(bootstrapRequired ? "bootstrap" : "login");
  });
}

function toggleAuthMode() {
  if (authMode === "bootstrap") {
    showAuthGate("login");
  } else {
    showAuthGate("bootstrap");
  }
}

function renderToday(items) {
  if (!items.length) {
    todayBox.innerHTML = `<section class="today-card"><strong>Nenhum responsavel para hoje</strong><p class="muted">Confira se hoje esta na escala ou se foi cadastrado como feriado.</p></section>`;
    return;
  }
  const main = items[0];
  todayBox.innerHTML = `
    <section class="today-card">
      <p class="muted">Dia</p>
      <h2>${formatDate(main.date)}</h2>
      <p class="muted">Colaborador</p>
      <div class="person"><span class="person-icon">●</span>${main.student?.name || "Sem colaborador"}</div>
      <p class="muted">Foto</p>
      ${main.student?.photo ? `<img src="/${main.student.photo}" alt="${main.student?.name || "Colaborador"}">` : `<div class="muted">Sem foto cadastrada</div>`}
    </section>
    <section class="today-table">
      <h2>A boa <span class="badge">${items.length}</span></h2>
      <table>
        <thead>
          <tr><th>Data da boa</th><th>Produto</th><th>Fez a boa?</th><th>Colaborador</th><th></th></tr>
        </thead>
        <tbody>
          ${items.map((item) => `
            <tr>
              <td>${formatDate(item.date)}</td>
              <td>${displayProduct(item.product)}</td>
              <td><span class="${item.record?.status === "Não" ? "status-no" : item.record?.status === "Sim" ? "status-yes" : "muted"}">${item.record?.status || "Pendente"}</span></td>
              <td>${item.student?.name || "Sem colaborador"}</td>
              <td class="actions">
                <button class="icon-button yes" type="button" title="Marcar que trouxe" aria-label="Marcar que trouxe" data-delivery="Sim" data-date="${item.date}" data-student="${item.student?.id || ""}" data-product="${item.product}">👍</button>
                <button class="icon-button no" type="button" title="Marcar que nao trouxe" aria-label="Marcar que nao trouxe" data-delivery="Não" data-date="${item.date}" data-student="${item.student?.id || ""}" data-product="${item.product}">👎</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <form id="extraTodayForm" class="extra-form">
        <select id="extraStudent" required>
          <option value="">Colaborador</option>
          ${studentOptions.map((student) => `<option value="${student.id}">${student.name}${student.active ? "" : " (Inativo)"}</option>`).join("")}
        </select>
        <input id="extraProduct" type="text" value="Pão" placeholder="Produto" list="productSuggestions" required>
        <datalist id="productSuggestions">
          ${productOptions.map((product) => `<option value="${product}"></option>`).join("")}
        </datalist>
        <button type="submit">Adicionar</button>
      </form>
    </section>
    <section class="contact-card">
      <p class="muted">E-mail Colaborador</p>
      <h2>${main.student?.email || "Sem e-mail cadastrado"}</h2>
      <p class="muted">${main.student?.phone ? "WhatsApp " + formatPhone(main.student.phone) : "sem telefone cadastrado"}</p>
    </section>
  `;
  todayBox.querySelectorAll("[data-delivery]").forEach((button) => {
    button.addEventListener("click", async () => {
      await saveDelivery(button.dataset.date, button.dataset.student, button.dataset.product, button.dataset.delivery);
    });
  });
  todayBox.querySelector("#extraTodayForm")?.addEventListener("submit", saveExtraTodayItem);
}

function renderUpcoming(items) {
  upcoming.innerHTML = items.map((item) => `
    <div class="row">
      <div>
        <div class="date">${formatDate(item.date)}</div>
        <div class="muted">${item.weekday}</div>
      </div>
      <div>
        <div class="person-inline">
          ${avatarHtml(item.student)}
          <strong>${item.student?.name || "Aluno nao encontrado"}</strong>
        </div>
        <div class="muted">${displayProduct(item.product || "Pão")} ${item.student?.phone ? "| WhatsApp " + formatPhone(item.student.phone) : "| sem telefone cadastrado"}</div>
      </div>
    </div>
  `).join("");
}

function renderQueue(items) {
  queueItems = items;
  queue.innerHTML = items.map((item) => `
    <button class="queue-row ${item.active ? "" : "inactive"}" type="button" data-student-id="${item.id}">
      <div class="date">${item.order > 0 ? item.order : "sem ordem"}</div>
      <div>
        <div class="person-inline">
          ${avatarHtml(item)}
          <strong>${item.name}</strong>
          ${item.active ? "" : `<span class="tag inactive-tag">Inativo</span>`}
          ${item.vacation ? `<span class="tag vacation-tag">Ferias</span>` : ""}
        </div>
        <div class="muted">${item.phone ? formatPhone(item.phone) : "sem telefone cadastrado"}</div>
      </div>
    </button>
  `).join("");
  queue.querySelectorAll("[data-student-id]").forEach((button) => {
    button.addEventListener("click", () => {
      openStudentDialog(queueItems.find((item) => item.id === button.dataset.studentId), !canEdit);
    });
  });
}

function renderHolidays(items) {
  holidays.innerHTML = items.map((item) => `
    <div class="holiday-row">
      <div class="date">${formatDate(item.date)}</div>
      <div>
        <strong>${item.name || "Feriado"}</strong>
        <div class="muted">Ignorado no planejamento</div>
      </div>
      <button type="button" data-remove-holiday="${item.date}">Remover</button>
    </div>
  `).join("");

  holidays.querySelectorAll("[data-remove-holiday]").forEach((button) => {
    button.addEventListener("click", async () => {
      await apiDelete(`/api/holidays/${button.dataset.removeHoliday}`);
      await load();
    });
  });
}

function renderVacations(items) {
  vacations.innerHTML = items.length ? items.map((item) => `
    <div class="holiday-row">
      <div class="date">${formatDate(item.startDate)} - ${formatDate(item.endDate)}</div>
      <div>
        <strong>${item.student?.name || "Colaborador"}</strong>
        <div class="muted">${item.notes || "Periodo de ferias"}</div>
      </div>
      <button type="button" data-remove-vacation="${item.id}">Remover</button>
    </div>
  `).join("") : `<div class="muted">Nenhuma ferias cadastrada.</div>`;

  vacations.querySelectorAll("[data-remove-vacation]").forEach((button) => {
    button.addEventListener("click", async () => {
      await apiDelete(`/api/vacations/${button.dataset.removeVacation}`);
      await load();
    });
  });
}

function renderUsers(items) {
  if (!canManageUsers) {
    users.innerHTML = `<div class="muted">Somente administradores podem acessar este cadastro.</div>`;
    return;
  }
  users.innerHTML = items.length ? items.map((item) => `
    <button class="queue-row" type="button" data-user-id="${item.id}">
      <div class="date">${item.role === "admin" ? "adm" : item.role === "editor" ? "alt" : "view"}</div>
      <div>
        <div class="person-inline">
          <strong>${item.name}</strong>
          <span class="tag">${roleLabel(item.role)}</span>
        </div>
        <div class="muted">@${item.username}</div>
      </div>
    </button>
  `).join("") : `<div class="muted">Nenhum usuario cadastrado.</div>`;

  users.querySelectorAll("[data-user-id]").forEach((button) => {
    button.addEventListener("click", () => {
      openUserDialog(userOptions.find((item) => item.id === button.dataset.userId) || null);
    });
  });
}

function renderHistory(items) {
  history.innerHTML = items.slice(0, 60).map((group) => `
    <div class="history-date">📅 ${formatDate(group.date)} <span class="badge">${group.count}</span></div>
    ${group.items.map((item) => `
      <div class="history-row">
        <div><strong>${item.student?.name || item.studentId || "Sem colaborador"}</strong></div>
        <div><span class="${item.status === "Não" ? "status-no" : "status-yes"}">${item.status || "-"}</span></div>
        <div><strong>${displayProduct(item.product)}</strong><div class="muted">${item.source === "app" ? "registrado no app" : "importado do XLSX"}</div></div>
        <div>${formatDate(item.date)}</div>
      </div>
    `).join("")}
  `).join("");
}

function renderCalendar(payload) {
  const monthNames = ["janeiro", "fevereiro", "marco", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  calendarTitle.textContent = `${monthNames[payload.month - 1]} de ${payload.year}`;
  const firstDay = new Date(payload.year, payload.month - 1, 1).getDay();
  const leading = Array.from({ length: firstDay }, () => `<div class="day empty"></div>`).join("");
  const totalCells = firstDay + payload.days.length;
  const trailing = Array.from({ length: (7 - (totalCells % 7)) % 7 }, () => `<div class="day empty"></div>`).join("");
  calendar.innerHTML = `
    ${["dom", "seg", "ter", "qua", "qui", "sex", "sab"].map((name) => `<div class="weekday-head">${name}</div>`).join("")}
    ${leading}
    ${payload.days.map((day) => `
    <button class="day ${day.isWeekend ? "weekend" : ""} ${day.holiday ? "holiday" : ""}" type="button" data-calendar-day="${day.date}">
      <div class="day-number">${day.day}</div>
      <div class="muted">${day.holiday || day.weekday}</div>
      ${day.holiday ? `<div class="calendar-item holiday-item">${day.holiday}</div>` : ""}
      ${day.responsibilities.map((item) => `
        <div class="calendar-item ${item.record?.status === "Não" ? "no" : item.record?.status === "Sim" ? "done" : ""}">
          <strong><span class="product-icon">${productIcon(item.product)}</span>${item.student?.name || "Sem aluno"}</strong><br>
          ${displayProduct(item.product)}${item.record ? " | " + item.record.status : ""}
        </div>
      `).join("")}
    </button>
  `).join("")}
    ${trailing}
  `;
  calendar.querySelectorAll("[data-calendar-day]").forEach((button) => {
    button.addEventListener("click", () => {
      const day = payload.days.find((item) => item.date === button.dataset.calendarDay);
      openDayDialog(day);
    });
  });
}

function openDayDialog(day) {
  dayDialogTitle.textContent = `${formatDate(day.date)} - ${day.weekday}`;
  const items = day.responsibilities || [];
  dayDialogBody.innerHTML = `
    <div class="dialog-hero">
      <div class="dialog-hero-icon" aria-hidden="true">📅</div>
      <div class="dialog-hero-copy">
        <div class="dialog-kicker">Agenda do dia</div>
        <h3 class="dialog-hero-title">${formatDate(day.date)}</h3>
        <p class="dialog-description">Responsabilidades planejadas e lançamentos registrados para este dia.</p>
      </div>
    </div>
    ${day.holiday ? `<div class="dialog-alert"><strong>Feriado</strong><span>${day.holiday}</span></div>` : ""}
    ${items.length ? items.map((item) => `
      <div class="dialog-item">
        <div class="dialog-product">${productIcon(item.product)} ${displayProduct(item.product)}</div>
        <div><strong>${item.student?.name || "Sem colaborador"}</strong></div>
        <div class="muted">${item.student?.email || "sem e-mail"}${item.student?.phone ? " | " + formatPhone(item.student.phone) : ""}</div>
        <div>Status: <span class="${item.record?.status === "Não" ? "status-no" : item.record?.status === "Sim" ? "status-yes" : "muted"}">${item.record?.status || "Pendente"}</span></div>
        ${item.record?.notes ? `<div class="muted">${item.record.notes}</div>` : ""}
        <div class="actions">
          <button class="icon-button yes" type="button" title="Marcar que trouxe" aria-label="Marcar que trouxe" data-dialog-delivery="Sim" data-date="${item.date}" data-student="${item.student?.id || ""}" data-product="${item.product}">👍</button>
          <button class="icon-button no" type="button" title="Marcar que nao trouxe" aria-label="Marcar que nao trouxe" data-dialog-delivery="Não" data-date="${item.date}" data-student="${item.student?.id || ""}" data-product="${item.product}">👎</button>
        </div>
      </div>
    `).join("") : `<p class="muted">Nenhum item registrado ou planejado para este dia.</p>`}
    <form class="extra-form dialog-extra-form" data-dialog-extra-form>
      <select data-dialog-extra-student required>
        <option value="">Colaborador</option>
        ${studentOptions.map((student) => `<option value="${student.id}">${student.name}${student.active ? "" : " (Inativo)"}</option>`).join("")}
      </select>
      <input type="text" value="Pão" placeholder="Produto" list="dialogProductSuggestions" data-dialog-extra-product required>
      <datalist id="dialogProductSuggestions">
        ${productOptions.map((product) => `<option value="${product}"></option>`).join("")}
      </datalist>
      <button type="submit">Adicionar extra</button>
    </form>
  `;
  dayDialogBody.querySelectorAll("[data-dialog-delivery]").forEach((button) => {
    button.addEventListener("click", async () => {
      await saveDelivery(button.dataset.date, button.dataset.student, button.dataset.product, button.dataset.dialogDelivery);
      dayDialog.close();
    });
  });
  dayDialogBody.querySelector("[data-dialog-extra-form]")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const studentField = dayDialogBody.querySelector("[data-dialog-extra-student]");
    const productField = dayDialogBody.querySelector("[data-dialog-extra-product]");
    await saveDelivery(day.date, studentField.value, productField.value, "Sim");
    dayDialog.close();
  });
  dayDialog.showModal();
}

async function saveHoliday(event) {
  event.preventDefault();
  if (!canEdit) return;
  await withLoading(async () => {
    await apiPostJson("/api/holidays", { date: holidayDate.value, name: holidayName.value });
    holidayForm.reset();
    await load();
  });
}

async function saveVacation(event) {
  event.preventDefault();
  if (!canEdit) return;
  await withLoading(async () => {
    await apiPostJson("/api/vacations", {
      studentId: vacationStudent.value,
      startDate: vacationStart.value,
      endDate: vacationEnd.value,
      notes: vacationNotes.value
    });
    vacationForm.reset();
    vacationStudent.innerHTML = `<option value="">Colaborador</option>${studentOptions.map((student) => `<option value="${student.id}">${student.name}${student.active ? "" : " (Inativo)"}</option>`).join("")}`;
    await load();
  });
}

async function saveDelivery(date, studentId, product, status) {
  if (!canEdit) return;
  await withLoading(async () => {
    await apiPostJson("/api/deliveries", { date, studentId, product, status });
    await load();
  });
}

async function saveExtraTodayItem(event) {
  event.preventDefault();
  if (!canEdit) return;
  const today = new Date();
  const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  await saveDelivery(
    dateKey,
    todayBox.querySelector("#extraStudent").value,
    todayBox.querySelector("#extraProduct").value,
    "Sim"
  );
}

function openStudentDialog(student = null, readOnly = false) {
  studentDialogTitle.textContent = student ? "Editar colaborador" : "Novo colaborador";
  studentId.value = student?.id || "";
  studentName.value = student?.name || "";
  studentOrder.value = student?.order || "";
  studentEmail.value = student?.email || "";
  studentPhone.value = formatPhone(student?.phoneRaw || student?.phone || "");
  studentPhoto.value = student?.photo || "";
  studentPhotoFile.value = "";
  renderStudentPhotoPreview(student?.photo || "");
  studentActive.checked = student?.active ?? true;
  setStudentDialogReadOnly(readOnly);
  studentDialog.showModal();
}

function setStudentDialogReadOnly(readOnly) {
  [studentName, studentOrder, studentEmail, studentPhone, studentPhotoFile, replaceStudentPhoto, studentActive].forEach((field) => {
    field.disabled = readOnly;
  });
  studentForm.querySelector("button[type='submit']").hidden = readOnly;
  studentPhotoPath.textContent = readOnly ? `${studentPhotoPath.textContent} (somente leitura)` : studentPhotoPath.textContent.replace(" (somente leitura)", "");
}

async function saveStudent(event) {
  event.preventDefault();
  if (!canEdit) return;
  await withLoading(async () => {
    let photoPath = studentPhoto.value;
    if (studentPhotoFile.files[0]) {
      const uploaded = await uploadStudentPhoto(studentId.value, studentPhotoFile.files[0]);
      photoPath = uploaded.photo;
    }
    await apiPostJson("/api/students", {
      id: studentId.value,
      name: studentName.value,
      order: Number(studentOrder.value || 0),
      email: studentEmail.value,
      phone: digitsOnly(studentPhone.value),
      phoneRaw: digitsOnly(studentPhone.value),
      photo: photoPath,
      active: studentActive.checked
    });
    studentDialog.close();
    await load();
  });
}

function openUserDialog(user = null) {
  if (!canManageUsers) return;
  userDialogTitle.textContent = user ? "Editar usuario" : "Novo usuario";
  userId.value = user?.id || "";
  userName.value = user?.name || "";
  userUsername.value = user?.username || "";
  userPassword.value = "";
  userRole.value = user?.role || "viewer";
  deleteUser.hidden = !user;
  userDialog.showModal();
}

async function saveUser(event) {
  event.preventDefault();
  if (!canManageUsers) return;
  await withLoading(async () => {
    await apiPostJson("/api/users", {
      id: userId.value,
      name: userName.value,
      username: userUsername.value,
      password: userPassword.value,
      role: userRole.value
    });
    userDialog.close();
    await load();
  });
}

async function removeUser() {
  if (!canManageUsers || !userId.value) return;
  await withLoading(async () => {
    await apiDelete(`/api/users/${userId.value}`);
    userDialog.close();
    await load();
  });
}

async function uploadStudentPhoto(id, file) {
  const dataUrl = await fileToDataUrl(file);
  return apiPostJson("/api/student-photo", { studentId: id || studentName.value, filename: file.name, dataUrl });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderStudentPhotoPreview(photoPath) {
  studentPhotoPath.textContent = photoPath || "Sem foto cadastrada";
  if (photoPath) {
    studentPhotoPreview.src = `/${photoPath}`;
    studentPhotoPreview.hidden = false;
  } else {
    studentPhotoPreview.removeAttribute("src");
    studentPhotoPreview.hidden = true;
  }
}

async function previewSelectedPhoto() {
  const file = studentPhotoFile.files[0];
  if (!file) return;
  studentPhotoPreview.src = await fileToDataUrl(file);
  studentPhotoPreview.hidden = false;
  studentPhotoPath.textContent = file.name;
}

function moveMonth(delta) {
  calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + delta, 1);
  load();
}

function switchView(viewId) {
  document.querySelectorAll(".tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewId);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });
  const activeButton = document.querySelector(`.tab[data-view="${viewId}"]`);
  if (menuCurrentLabel && activeButton) {
    menuCurrentLabel.textContent = activeButton.dataset.label || activeButton.textContent || "Hoje";
  }
  setFluidMenuExpanded(false);
}

function setFluidMenuExpanded(expanded) {
  if (!fluidMenu || !menuToggle) {
    return;
  }
  fluidMenu.dataset.expanded = expanded ? "true" : "false";
  menuToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
}

function toggleFluidMenu() {
  if (!fluidMenu) {
    return;
  }
  setFluidMenuExpanded(fluidMenu.dataset.expanded !== "true");
}

function formatDate(dateKey) {
  const [year, month, day] = dateKey.split("-");
  return `${day}/${month}/${year}`;
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function productKey(product) {
  const key = normalizeText(product);
  if (key === "pao") return "bread";
  if (key === "pao de queijo") return "cheese-bread";
  if (key === "bolo") return "cake";
  if (key === "mortadela") return "mortadella";
  if (key === "margarina" || key === "margarina 1kg" || key === "manteiga") return "spread";
  if (key === "coca" || key === "cafe") return "drink";
  return "other";
}

function productIcon(product) {
  const key = productKey(product);
  return {
    "bread": "🍞",
    "cheese-bread": "🧀",
    "cake": "🍰",
    "mortadella": "🥪",
    "spread": "🧈",
    "drink": "🥤",
    "other": "📦"
  }[key];
}

function displayProduct(product) {
  const key = normalizeText(product);
  if (key === "pao") return "Pão";
  if (key === "pao de queijo") return "Pão de Queijo";
  return product || "";
}

function digitsOnly(value) {
  return String(value || "").replace(/\D+/g, "");
}

function formatPhone(value) {
  const digits = digitsOnly(value);
  if (!digits) return "";

  const local = digits.startsWith("55") && digits.length > 11 ? digits.slice(2) : digits;
  if (local.length < 10) return `+55 ${local}`;

  const normalized = local.slice(-11);
  const area = normalized.slice(0, 2);
  const subscriber = normalized.slice(2);

  if (subscriber.length === 9) {
    return `+55 (${area}) ${subscriber.slice(0, 5)}-${subscriber.slice(5)}`;
  }
  if (subscriber.length === 8) {
    return `+55 (${area}) ${subscriber.slice(0, 4)}-${subscriber.slice(4)}`;
  }
  return `+55 (${area}) ${subscriber}`;
}

function avatarHtml(student) {
  if (student?.photo) {
    return `<img class="avatar" src="/${student.photo}" alt="${student.name || "Colaborador"}">`;
  }
  const initial = (student?.name || "?").trim().slice(0, 1).toUpperCase();
  return `<span class="avatar avatar-fallback">${initial}</span>`;
}

async function withLoading(task) {
  showLoading();
  try {
    return await task();
  } finally {
    hideLoading();
  }
}

function showLoading() {
  loadingCount += 1;
  loadingOverlay.hidden = false;
}

function hideLoading() {
  loadingCount = Math.max(0, loadingCount - 1);
  if (loadingCount === 0) {
    loadingOverlay.hidden = true;
  }
}
