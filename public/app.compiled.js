const React = window.React;
const ReactDOM = window.ReactDOM;
const LucideReact = window.LucideReact || window.lucideReact || {};
const {
  createPortal
} = ReactDOM;
function fallbackPath(name) {
  const paths = {
    ArrowLeft: ["M19 12H5", "M12 19l-7-7 7-7"],
    ArrowRight: ["M5 12h14", "M12 5l7 7-7 7"],
    Bell: ["M6 8a6 6 0 0 1 12 0c0 7 3 6 3 9H3c0-3 3-2 3-9", "M10 21h4"],
    CalendarDays: ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2-2v14H3V6a2 2 0 0 1 2-2", "M8 14h.01", "M12 14h.01", "M16 14h.01", "M8 18h.01", "M12 18h.01"],
    CalendarRange: ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2-2v14H3V6a2 2 0 0 1 2-2", "M7 15h4", "M13 15h4", "M7 18h10"],
    Check: ["M20 6 9 17l-5-5"],
    ChevronLeft: ["M15 18l-6-6 6-6"],
    ChevronRight: ["M9 18l6-6-6-6"],
    Circle: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18"],
    CircleCheckBig: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18", "M8 12l3 3 5-6"],
    Clock3: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18", "M12 7v5l3 2"],
    Eye: ["M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"],
    FileText: ["M14 2H6a2 2 0 0 0-2 2v16h16V8z", "M14 2v6h6", "M8 13h8", "M8 17h8", "M8 9h2"],
    HeartHandshake: ["M12 21s-7-4.4-9-9a5 5 0 0 1 8-5 5 5 0 0 1 8 5c-2 4.6-9 9-9 9", "M8 12h8", "M10 10l4 4"],
    Home: ["M3 11l9-8 9 8", "M5 10v10h14V10", "M9 20v-6h6v6"],
    History: ["M3 12a9 9 0 1 0 3-6.7", "M3 4v5h5", "M12 7v5l4 2"],
    LoaderCircle: ["M21 12a9 9 0 0 1-9 9"],
    LogOut: ["M10 17l5-5-5-5", "M15 12H3", "M21 19V5a2 2 0 0 0-2-2h-6"],
    Menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
    MoonStar: ["M21 14.5A8 8 0 0 1 9.5 3 7 7 0 1 0 21 14.5", "M17 3v4", "M15 5h4"],
    PencilLine: ["M4 20h4l11-11-4-4L4 16v4", "M13 6l4 4"],
    Plus: ["M12 5v14", "M5 12h14"],
    RefreshCw: ["M20 6v6h-6", "M4 18v-6h6", "M20 12a8 8 0 0 0-14-5", "M4 12a8 8 0 0 0 14 5"],
    Save: ["M5 3h12l2 2v16H5z", "M8 3v6h8V3", "M8 21v-7h8v7"],
    ShieldCheck: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10", "M9 12l2 2 4-5"],
    Sparkles: ["M12 3l1.5 5L19 10l-5.5 2L12 17l-1.5-5L5 10l5.5-2z", "M19 17v4", "M17 19h4"],
    Trash2: ["M3 6h18", "M8 6V4h8v2", "M6 6l1 15h10l1-15", "M10 11v6", "M14 11v6"],
    Upload: ["M12 3v12", "M7 8l5-5 5 5", "M5 21h14"],
    User: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M4 21a8 8 0 0 1 16 0"],
    Users: ["M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M2 21a7 7 0 0 1 14 0", "M17 11a3 3 0 1 0 0-6", "M18 21a5 5 0 0 0-3-4.6"],
    X: ["M18 6 6 18", "M6 6l12 12"]
  };
  return paths[name] || paths.Circle;
}
const FallbackIcon = ({
  className = "",
  name = "",
  label = ""
}) => React.createElement("svg", {
  className: `${className} fallback-svg-icon`,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false"
}, fallbackPath(name).map((d, index) => React.createElement("path", {
  key: index,
  d
})));
const icon = (name, label) => LucideReact[name] || (props => React.createElement(FallbackIcon, {
  ...props,
  name,
  label
}));
const ArrowLeft = icon("ArrowLeft", "<");
const ArrowRight = icon("ArrowRight", ">");
const Bell = icon("Bell", "!");
const CalendarDays = icon("CalendarDays", "cal");
const CalendarRange = icon("CalendarRange", "cal");
const Check = icon("Check", "ok");
const ChevronLeft = icon("ChevronLeft", "<");
const ChevronRight = icon("ChevronRight", ">");
const Circle = icon("Circle", "o");
const CircleCheckBig = icon("CircleCheckBig", "ok");
const Clock3 = icon("Clock3", "h");
const Eye = icon("Eye", "ver");
const FileText = icon("FileText", "doc");
const HeartHandshake = icon("HeartHandshake", "*");
const Home = icon("Home", "ini");
const History = icon("History", "hist");
const LoaderCircle = icon("LoaderCircle", "...");
const LogOut = icon("LogOut", "sair");
const Menu = icon("Menu", "menu");
const MoonStar = icon("MoonStar", "fer");
const PencilLine = icon("PencilLine", "edit");
const Plus = icon("Plus", "+");
const RefreshCw = icon("RefreshCw", "att");
const Save = icon("Save", "salvar");
const ShieldCheck = icon("ShieldCheck", "seg");
const Sparkles = icon("Sparkles", "*");
const Trash2 = icon("Trash2", "del");
const Upload = icon("Upload", "upload");
const User = icon("User", "user");
const Users = icon("Users", "users");
const X = icon("X", "x");
const NAV_ITEMS = [{
  key: "today",
  label: "Hoje",
  icon: /*#__PURE__*/React.createElement(Home, {
    className: "h-4 w-4"
  })
}, {
  key: "history",
  label: "Histórico",
  icon: /*#__PURE__*/React.createElement(History, {
    className: "h-4 w-4"
  })
}, {
  key: "calendar",
  label: "Calendário",
  icon: /*#__PURE__*/React.createElement(CalendarDays, {
    className: "h-4 w-4"
  })
}, {
  key: "queue",
  label: "Fila",
  icon: /*#__PURE__*/React.createElement(Users, {
    className: "h-4 w-4"
  })
}, {
  key: "holidays",
  label: "Feriados",
  icon: /*#__PURE__*/React.createElement(CalendarRange, {
    className: "h-4 w-4"
  })
}, {
  key: "vacations",
  label: "Férias",
  icon: /*#__PURE__*/React.createElement(MoonStar, {
    className: "h-4 w-4"
  })
}, {
  key: "users",
  label: "Usuários",
  icon: /*#__PURE__*/React.createElement(ShieldCheck, {
    className: "h-4 w-4"
  })
}];
const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const EXTRA_PRODUCT_SUGGESTIONS = ["Pão", "Pão de Queijo", "Bolo", "Mortadela", "Margarina", "Manteiga", "Presunto", "Coca", "Café", "Salgadinho"];
function classNames(...values) {
  return values.filter(Boolean).join(" ");
}
function apiUrl(path) {
  return path;
}
async function requestJson(path, init) {
  const response = await fetch(apiUrl(path), {
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    },
    ...init
  });
  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new Error(payload?.error || `Falha em ${path}`);
  }
  return payload;
}
const get = path => requestJson(path, {
  method: "GET"
});
const post = (path, body) => requestJson(path, {
  method: "POST",
  body: JSON.stringify(body)
});
const del = path => requestJson(path, {
  method: "DELETE"
});
function digitsOnly(value) {
  return value.replace(/\D+/g, "");
}
function formatPhone(value) {
  const digits = digitsOnly(String(value || ""));
  if (!digits) return "";
  const normalized = digits.startsWith("55") && digits.length >= 12 ? digits.slice(2) : digits;
  const ddd = normalized.slice(0, 2);
  const rest = normalized.slice(2);
  if (!ddd || !rest) return digits;
  if (rest.length <= 4) {
    return `+55 (${ddd}) ${rest}`;
  }
  if (rest.length <= 8) {
    return `+55 (${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
  }
  return `+55 (${ddd}) ${rest.slice(0, 5)}-${rest.slice(5, 9)}`;
}
function formatDateBR(key) {
  if (!key) return "";
  const date = new Date(`${key}T00:00:00`);
  if (Number.isNaN(date.getTime())) return key;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}
function formatMonthLabel(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric"
  }).format(date);
}
function weekdayLabel(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long"
  }).format(date);
}
function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function monthCursorKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}
function parseMonthCursor(key) {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month - 1, 1);
}
function displayProduct(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (!normalized) return "";
  if (normalized === "pao") return "Pão";
  if (normalized === "pao de queijo") return "Pão de Queijo";
  return String(value);
}
function badgeTone(status) {
  const normalized = String(status || "").toLowerCase();
  if (normalized === "sim") return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  if (normalized === "não" || normalized === "nao") return "border-rose-500/30 bg-rose-500/10 text-rose-300";
  if (normalized === "pendente") return "border-amber-500/30 bg-amber-500/10 text-amber-300";
  return "border-white/10 bg-white/5 text-zinc-300";
}
function productTone(product) {
  const normalized = displayProduct(product).toLowerCase();
  if (normalized === "pão") return "border-sky-500/30 bg-sky-500/10 text-sky-200";
  if (normalized === "pão de queijo") return "border-amber-500/30 bg-amber-500/10 text-amber-200";
  if (normalized.includes("bolo")) return "border-violet-500/30 bg-violet-500/10 text-violet-200";
  if (normalized.includes("coca") || normalized.includes("café")) return "border-cyan-500/30 bg-cyan-500/10 text-cyan-200";
  if (normalized.includes("mortadela") || normalized.includes("presunto")) return "border-rose-500/30 bg-rose-500/10 text-rose-200";
  return "border-white/10 bg-white/5 text-zinc-200";
}
function initials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return parts.slice(0, 2).map(part => part[0]?.toUpperCase()).join("");
}
function isHolidayDate(holidays, key) {
  return holidays.some(holiday => holiday.date === key);
}
function isInVacationRange(vacation, key) {
  return key >= vacation.startDate && key <= vacation.endDate;
}
function studentVacationToday(studentId, vacations, key) {
  return vacations.some(vacation => vacation.studentId === studentId && isInVacationRange(vacation, key));
}
function studentVacationPeriod(studentId, vacations, key) {
  return vacations.find(vacation => vacation.studentId === studentId && isInVacationRange(vacation, key)) || null;
}
function vacationPeriodLabel(vacation) {
  return `Em férias de ${formatDateBR(vacation.startDate)} até ${formatDateBR(vacation.endDate)}`;
}
function sortQueue(students, vacations, key) {
  return [...students].sort((left, right) => {
    const leftVac = studentVacationToday(left.id, vacations, key);
    const rightVac = studentVacationToday(right.id, vacations, key);
    const leftOrder = Number(left.order || 0);
    const rightOrder = Number(right.order || 0);
    return Number(!left.active) - Number(!right.active) || Number(leftOrder <= 0) - Number(rightOrder <= 0) || (leftVac === rightVac ? 0 : leftVac ? 1 : -1) || (leftOrder || 9999) - (rightOrder || 9999) || left.name.localeCompare(right.name);
  });
}
function Dialog({
  open,
  title,
  subtitle,
  wide = false,
  onClose,
  children
}) {
  if (!open) return null;
  return createPortal(/*#__PURE__*/React.createElement("div", {
    className: "app-dialog-overlay",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: classNames("app-dialog", wide ? "app-dialog-wide" : ""),
    onClick: event => event.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "app-dialog-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-xl font-semibold text-zinc-50"
  }, title), subtitle ? /*#__PURE__*/React.createElement("p", {
    className: "mt-1 text-sm text-zinc-400"
  }, subtitle) : null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClose,
    className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-100 transition hover:bg-white/10",
    "aria-label": "Fechar"
  }, /*#__PURE__*/React.createElement(X, {
    className: "h-4 w-4"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "app-dialog-body"
  }, children))), document.body);
}
function LoadingLayer({
  label = "Carregando..."
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-[300] grid place-items-center bg-black/70 px-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center gap-4 rounded-[28px] border border-white/10 bg-[#171717] px-6 py-5 shadow-soft"
  }, /*#__PURE__*/React.createElement("img", {
    src: "/loading.gif",
    alt: label,
    className: "h-40 w-auto max-w-[80vw] rounded-xl object-cover"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-300"
  }, label)));
}
function LoginScreen({
  loading,
  bootstrapRequired,
  error,
  onSubmit
}) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [localError, setLocalError] = React.useState("");
  const mode = bootstrapRequired ? "bootstrap" : "login";
  const submit = () => {
    if (!username.trim() || !password.trim()) {
      setLocalError("Preencha usuario e senha.");
      return;
    }
    if (bootstrapRequired && !name.trim()) {
      setLocalError("Preencha o nome do primeiro administrador.");
      return;
    }
    setLocalError("");
    onSubmit({
      username: username.trim(),
      password: password.trim(),
      name: name.trim()
    });
  };
  const currentError = error || localError;
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-[#111111] text-zinc-100"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col justify-between rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.10),_rgba(17,17,17,0.96)_54%)] p-8 shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
  }, /*#__PURE__*/React.createElement("img", {
    src: "/pao.png",
    alt: "P\xE3o",
    className: "h-10 w-10 object-contain"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    className: "text-3xl font-semibold tracking-tight sm:text-4xl"
  }, "A boa do p\xE3o"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1 text-sm text-zinc-400"
  }, "Controle de escala, hist\xF3rico, f\xE9rias e lan\xE7amentos em tempo real."))), /*#__PURE__*/React.createElement("div", {
    className: "mt-10 grid gap-4 text-sm text-zinc-300 sm:grid-cols-2"
  }, /*#__PURE__*/React.createElement(FeatureCard, {
    icon: /*#__PURE__*/React.createElement(Clock3, {
      className: "h-4 w-4"
    }),
    title: "Fluxo di\xE1rio"
  }, "Hoje, calend\xE1rio e pr\xF3ximos dias na mesma tela."), /*#__PURE__*/React.createElement(FeatureCard, {
    icon: /*#__PURE__*/React.createElement(ShieldCheck, {
      className: "h-4 w-4"
    }),
    title: "Acesso por perfil"
  }, "Visualiza\xE7\xE3o, edi\xE7\xE3o e administra\xE7\xE3o com sess\xE3o no servidor."), /*#__PURE__*/React.createElement(FeatureCard, {
    icon: /*#__PURE__*/React.createElement(HeartHandshake, {
      className: "h-4 w-4"
    }),
    title: "Extra e hist\xF3rico"
  }, "Lan\xE7amentos extras, feriados, f\xE9rias e hist\xF3rico unificados."), /*#__PURE__*/React.createElement(FeatureCard, {
    icon: /*#__PURE__*/React.createElement(Sparkles, {
      className: "h-4 w-4"
    }),
    title: "Interface nova"
  }, "Tela React nativa, sem iframe e sem carregar em loop."))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[32px] border border-white/10 bg-[#171717] p-8 shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-8 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5"
  }, /*#__PURE__*/React.createElement("img", {
    src: "/pao.png",
    alt: "P\xE3o",
    className: "h-7 w-7 object-contain"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl font-semibold"
  }, "Entrar"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-zinc-400"
  }, mode === "bootstrap" ? "Crie o primeiro administrador para liberar o acesso." : "Use seu usuario e senha para abrir a plataforma."))), /*#__PURE__*/React.createElement("div", {
    className: "grid gap-4"
  }, bootstrapRequired ? /*#__PURE__*/React.createElement(Field, {
    label: "Nome"
  }, /*#__PURE__*/React.createElement("input", {
    value: name,
    onChange: event => setName(event.target.value),
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-sky-500/40 focus:bg-white/7",
    placeholder: "Nome exibido"
  })) : null, /*#__PURE__*/React.createElement(Field, {
    label: "Usu\xE1rio"
  }, /*#__PURE__*/React.createElement("input", {
    value: username,
    onChange: event => setUsername(event.target.value),
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-sky-500/40 focus:bg-white/7",
    placeholder: "usuario",
    autoComplete: "username"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Senha"
  }, /*#__PURE__*/React.createElement("input", {
    value: password,
    onChange: event => setPassword(event.target.value),
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-sky-500/40 focus:bg-white/7",
    placeholder: "senha",
    type: "password",
    autoComplete: "current-password"
  })), currentError ? /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-rose-300"
  }, currentError) : null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: submit,
    disabled: loading,
    className: "flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
  }, loading ? /*#__PURE__*/React.createElement(LoaderCircle, {
    className: "h-4 w-4 animate-spin"
  }) : /*#__PURE__*/React.createElement(ArrowRight, {
    className: "h-4 w-4"
  }), bootstrapRequired ? "Criar primeiro usuario" : "Entrar")), /*#__PURE__*/React.createElement("div", {
    className: "mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400"
  }, "As fotos, f\xE9rias, feriados, usu\xE1rios e lan\xE7amentos ficam na mesma base do backend atual.")))));
}
function FeatureCard({
  icon,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-white/10 bg-white/5 p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-zinc-100"
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "font-medium text-zinc-50"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 leading-6 text-zinc-400"
  }, children));
}
function Field({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "form-field text-sm text-zinc-300"
  }, /*#__PURE__*/React.createElement("span", null, label), children);
}
function App() {
  const [authLoading, setAuthLoading] = React.useState(true);
  const [authBusy, setAuthBusy] = React.useState(false);
  const [authError, setAuthError] = React.useState("");
  const [auth, setAuth] = React.useState(null);
  const [dashboard, setDashboard] = React.useState(null);
  const [calendar, setCalendar] = React.useState(null);
  const [calendarCursor, setCalendarCursor] = React.useState(() => new Date());
  const [activeTab, setActiveTab] = React.useState("today");
  const [busyLabel, setBusyLabel] = React.useState("");
  const [banner, setBanner] = React.useState(null);
  const [dayModalDate, setDayModalDate] = React.useState("");
  const [studentModalOpen, setStudentModalOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState(null);
  const [userModalOpen, setUserModalOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState(null);
  const [newHoliday, setNewHoliday] = React.useState({
    date: todayKey(),
    name: "Feriado"
  });
  const [newVacation, setNewVacation] = React.useState({
    studentId: "",
    startDate: todayKey(),
    endDate: todayKey(),
    notes: ""
  });
  const [todayExtra, setTodayExtra] = React.useState({
    studentId: "",
    product: "Pão",
    status: "Sim",
    notes: ""
  });
  const [studentDraft, setStudentDraft] = React.useState({
    name: "",
    order: "",
    active: true,
    phone: "",
    email: "",
    photo: ""
  });
  const [studentPhotoFile, setStudentPhotoFile] = React.useState(null);
  const [studentPhotoPreview, setStudentPhotoPreview] = React.useState("");
  const [userDraft, setUserDraft] = React.useState({
    username: "",
    name: "",
    role: "viewer",
    password: ""
  });
  const [monthBusy, setMonthBusy] = React.useState(false);
  const [actionBusy, setActionBusy] = React.useState(false);
  const isAdmin = auth?.user?.canManageUsers ?? false;
  const canEdit = auth?.user?.canEdit ?? false;
  const selectedDate = dayModalDate || "";
  const currentCalendarKey = React.useMemo(() => monthCursorKey(calendarCursor), [calendarCursor]);
  React.useEffect(() => {
    void initAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  React.useEffect(() => {
    if (auth?.authenticated) {
      void loadDashboard();
      void loadCalendar(calendarCursor);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.authenticated]);
  React.useEffect(() => {
    if (auth?.authenticated) {
      void loadCalendar(calendarCursor);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calendarCursor, auth?.authenticated]);
  React.useEffect(() => {
    const timer = window.setTimeout(() => setBanner(null), 4800);
    return () => window.clearTimeout(timer);
  }, [banner]);
  async function initAuth() {
    setAuthLoading(true);
    try {
      const status = await get("/api/auth/status");
      setAuth(status);
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Falha ao validar autenticação");
    } finally {
      setAuthLoading(false);
    }
  }
  async function loadDashboard() {
    setBusyLabel("Carregando dados...");
    try {
      const [agenda, today, history, students, health, holidays, vacations] = await Promise.all([get("/api/agenda"), get("/api/today"), get("/api/history"), get("/api/students"), get("/api/health"), get("/api/holidays"), get("/api/vacations")]);
      const users = isAdmin ? await get("/api/users") : [];
      setDashboard({
        agenda,
        today,
        history,
        students,
        health,
        users,
        holidays,
        vacations
      });
      if (!todayExtra.studentId) {
        const defaultStudent = agenda.activeQueue.find(student => student.active && !student.vacation) || students.find(student => student.active) || students[0];
        setTodayExtra(current => ({
          ...current,
          studentId: defaultStudent?.id || ""
        }));
      }
      if (!newVacation.studentId) {
        const firstEditable = students.find(student => student.active) || students[0];
        setNewVacation(current => ({
          ...current,
          studentId: firstEditable?.id || current.studentId
        }));
      }
    } catch (error) {
      if (error instanceof Error && /401/.test(error.message)) {
        setAuth(null);
        setBanner({
          kind: "error",
          text: "Sessão expirada. Entre novamente."
        });
      } else {
        setBanner({
          kind: "error",
          text: error instanceof Error ? error.message : "Falha ao carregar painel"
        });
      }
    } finally {
      setBusyLabel("");
    }
  }
  async function loadCalendar(cursor) {
    setMonthBusy(true);
    try {
      const month = cursor.getMonth() + 1;
      const year = cursor.getFullYear();
      const payload = await get(`/api/calendar?year=${year}&month=${month}`);
      setCalendar(payload);
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao carregar calendário"
      });
    } finally {
      setMonthBusy(false);
    }
  }
  async function submitAuth(payload) {
    setAuthBusy(true);
    setAuthError("");
    try {
      const endpoint = auth?.bootstrapRequired ? "/api/bootstrap-admin" : "/api/login";
      const body = auth?.bootstrapRequired ? {
        username: payload.username,
        password: payload.password,
        name: payload.name
      } : {
        username: payload.username,
        password: payload.password
      };
      await post(endpoint, body);
      const status = await get("/api/auth/status");
      setAuth(status);
      if (status.authenticated) {
        await Promise.all([loadDashboard(), loadCalendar(calendarCursor)]);
      }
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Falha no login");
    } finally {
      setAuthBusy(false);
    }
  }
  async function logout() {
    setAuthBusy(true);
    try {
      await post("/api/logout", {});
      setAuth(null);
      setDashboard(null);
      setCalendar(null);
      setActiveTab("today");
      setBanner(null);
    } finally {
      setAuthBusy(false);
    }
  }
  async function refreshAll(label = "Atualizando painel...") {
    if (!auth?.authenticated) return;
    setBusyLabel(label);
    try {
      await Promise.all([loadDashboard(), loadCalendar(calendarCursor)]);
    } finally {
      setBusyLabel("");
    }
  }
  async function recordDelivery(date, studentId, product, status) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await post("/api/deliveries", {
        date,
        studentId,
        product,
        status
      });
      setBanner({
        kind: "success",
        text: `Lançado: ${displayProduct(product)} - ${status}`
      });
      await refreshAll();
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao lançar item"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function saveStudent(draft, photoFile) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      const payload = {
        id: draft.id,
        name: draft.name,
        order: Number(draft.order || 0),
        active: draft.active,
        phone: draft.phone,
        phoneRaw: digitsOnly(draft.phone),
        email: draft.email,
        photo: draft.photo
      };
      const saved = await post("/api/students", payload);
      let finalPhoto = saved.photo || draft.photo;
      if (photoFile) {
        const dataUrl = await fileToDataUrl(photoFile);
        const upload = await post("/api/student-photo", {
          studentId: saved.id,
          filename: photoFile.name,
          dataUrl
        });
        finalPhoto = upload.photo;
        await post("/api/students", {
          ...payload,
          id: saved.id,
          photo: finalPhoto
        });
      }
      setStudentModalOpen(false);
      setEditingStudent(null);
      setStudentPhotoFile(null);
      setStudentPhotoPreview("");
      setBanner({
        kind: "success",
        text: `Colaborador salvo: ${saved.name}`
      });
      await refreshAll();
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao salvar colaborador"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function saveUser(draft) {
    if (!isAdmin) return;
    setActionBusy(true);
    try {
      await post("/api/users", {
        id: draft.id,
        username: draft.username,
        name: draft.name,
        role: draft.role,
        password: draft.password
      });
      setUserModalOpen(false);
      setEditingUser(null);
      setBanner({
        kind: "success",
        text: `Usuário salvo: ${draft.username}`
      });
      await refreshAll("Atualizando usuários...");
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao salvar usuário"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function removeUser(userId) {
    if (!isAdmin) return;
    setActionBusy(true);
    try {
      await del(`/api/users/${userId}`);
      setBanner({
        kind: "success",
        text: "Usuário removido"
      });
      await refreshAll("Atualizando usuários...");
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao remover usuário"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function saveHoliday(draft) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await post("/api/holidays", draft);
      setNewHoliday({
        date: todayKey(),
        name: "Feriado"
      });
      setBanner({
        kind: "success",
        text: "Feriado salvo"
      });
      await refreshAll("Atualizando feriados...");
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao salvar feriado"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function removeHoliday(date) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await del(`/api/holidays/${date}`);
      setBanner({
        kind: "success",
        text: "Feriado removido"
      });
      await refreshAll("Atualizando feriados...");
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao remover feriado"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function saveVacation(draft) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await post("/api/vacations", draft);
      setNewVacation(current => ({
        ...current,
        notes: ""
      }));
      setBanner({
        kind: "success",
        text: "Férias salvas"
      });
      await refreshAll("Atualizando férias...");
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao salvar férias"
      });
    } finally {
      setActionBusy(false);
    }
  }
  async function removeVacation(id) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await del(`/api/vacations/${id}`);
      setBanner({
        kind: "success",
        text: "Férias removidas"
      });
      await refreshAll("Atualizando férias...");
    } catch (error) {
      setBanner({
        kind: "error",
        text: error instanceof Error ? error.message : "Falha ao remover férias"
      });
    } finally {
      setActionBusy(false);
    }
  }
  function openStudentEditor(student) {
    setEditingStudent(student || null);
    setStudentDraft({
      id: student?.id,
      name: student?.name || "",
      order: String(student?.order ?? 0),
      active: student?.active ?? true,
      phone: formatPhone(student?.phoneRaw || student?.phone || ""),
      email: student?.email || "",
      photo: student?.photo || ""
    });
    setStudentPhotoFile(null);
    setStudentPhotoPreview(student?.photo || "");
    setStudentModalOpen(true);
  }
  function openUserEditor(user) {
    setEditingUser(user || null);
    setUserDraft({
      id: user?.id,
      username: user?.username || "",
      name: user?.name || "",
      role: user?.role || "viewer",
      password: ""
    });
    setUserModalOpen(true);
  }
  function openDay(date) {
    setDayModalDate(date);
  }
  const visibleTabs = React.useMemo(() => NAV_ITEMS.filter(item => item.key !== "users" || isAdmin), [isAdmin]);
  if (authLoading) {
    return /*#__PURE__*/React.createElement(LoadingLayer, {
      label: "Carregando autentica\xE7\xE3o..."
    });
  }
  if (!auth?.authenticated) {
    return /*#__PURE__*/React.createElement(LoginScreen, {
      bootstrapRequired: auth?.bootstrapRequired ?? false,
      loading: authBusy,
      error: authError,
      onSubmit: submitAuth
    });
  }
  const core = dashboard?.agenda;
  const calendarDay = calendar?.days.find(day => day.date === dayModalDate) || null;
  const currentHoliday = dashboard?.holidays.find(holiday => holiday.date === selectedDate);
  const todayItems = dashboard?.today || [];
  const queue = sortQueue(dashboard?.students || [], dashboard?.vacations || [], todayKey());
  const upcoming = core?.upcoming || [];
  const products = core?.products?.length ? core.products : EXTRA_PRODUCT_SUGGESTIONS;
  const activeStudents = queue.filter(student => student.active);
  const inactiveStudents = queue.filter(student => !student.active);
  const todaySummary = {
    total: todayItems.length,
    pending: todayItems.filter(item => !item.record).length,
    done: todayItems.filter(item => item.record?.status === "Sim").length
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen bg-[#111111] text-zinc-100"
  }, /*#__PURE__*/React.createElement("header", {
    className: "border-b border-white/10 bg-[#111111]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
  }, /*#__PURE__*/React.createElement("img", {
    src: "/pao.png",
    alt: "P\xE3o",
    className: "h-8 w-8 object-contain"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "text-sm font-medium text-zinc-100"
  }, "A boa do p\xE3o"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-zinc-400"
  }, auth.user?.name, "  -  ", auth.user?.role === "admin" ? "Administrador" : auth.user?.role === "editor" ? "Pode alterar" : "Somente visualizar"))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => void refreshAll(),
    className: "inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(RefreshCw, {
    className: "h-4 w-4"
  }), "Atualizar painel"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => void logout(),
    className: "inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(LogOut, {
    className: "h-4 w-4"
  }), "Sair")))), /*#__PURE__*/React.createElement("main", {
    className: "app-layout"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "app-sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-4 text-xs uppercase tracking-[0.28em] text-zinc-500"
  }, "Navega\xE7\xE3o"), /*#__PURE__*/React.createElement("nav", {
    className: "side-nav"
  }, visibleTabs.map(item => /*#__PURE__*/React.createElement("button", {
    key: item.key,
    type: "button",
    onClick: () => setActiveTab(item.key),
    className: classNames("side-nav-item", activeTab === item.key ? "side-nav-item-active" : "")
  }, /*#__PURE__*/React.createElement("span", {
    className: "side-nav-icon"
  }, item.icon), /*#__PURE__*/React.createElement("span", {
    className: "side-nav-label"
  }, item.label)))), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 rounded-2xl border border-white/10 bg-white/5 p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs uppercase tracking-[0.24em] text-zinc-500"
  }, "Resumo"), /*#__PURE__*/React.createElement("div", {
    className: "metric-list"
  }, /*#__PURE__*/React.createElement(Metric, {
    label: "Hoje",
    value: formatDateBR(todayKey())
  }), /*#__PURE__*/React.createElement(Metric, {
    label: "Pr\xF3ximo dia",
    value: formatDateBR(core?.nextDate || "") || "-"
  }), /*#__PURE__*/React.createElement(Metric, {
    label: "Colaboradores",
    value: String(dashboard?.students.length || 0)
  }), /*#__PURE__*/React.createElement(Metric, {
    label: "Feriados",
    value: String(dashboard?.holidays.length || 0)
  })))), /*#__PURE__*/React.createElement("section", {
    className: "content-stack"
  }, activeTab === "today" ? /*#__PURE__*/React.createElement("div", {
    className: "today-stats"
  }, /*#__PURE__*/React.createElement(StatCard, {
    title: "Pr\xF3ximo dia \xFAtil",
    value: formatDateBR(core?.nextDate || "") || "-",
    detail: core?.upcoming?.[0] ? `${displayProduct(core.upcoming[0].product)}  -  ${core.upcoming[0].student?.name || "sem colaborador"}` : "Sem previsão",
    icon: /*#__PURE__*/React.createElement(ArrowRight, {
      className: "h-5 w-5"
    })
  }), /*#__PURE__*/React.createElement(StatCard, {
    title: "A boa de hoje",
    value: formatDateBR(todayKey()),
    detail: todaySummary.total ? `${todaySummary.done} concluídos  -  ${todaySummary.pending} pendentes` : "Sem lançamentos",
    icon: /*#__PURE__*/React.createElement(CalendarDays, {
      className: "h-5 w-5"
    })
  })) : null, /*#__PURE__*/React.createElement("div", {
    className: "content-stack"
  }, activeTab === "today" && /*#__PURE__*/React.createElement(TodayPanel, {
    items: todayItems,
    dateKey: todayKey(),
    canEdit: canEdit,
    students: dashboard?.students || [],
    products: products,
    onLaunch: (studentId, product, status) => void recordDelivery(todayKey(), studentId, product, status),
    onOpenDay: date => openDay(date),
    todayExtra: todayExtra,
    setTodayExtra: setTodayExtra,
    onAddExtra: payload => void recordDelivery(todayKey(), payload.studentId, payload.product, payload.status)
  }), activeTab === "history" && /*#__PURE__*/React.createElement(HistoryPanel, {
    history: dashboard?.history || [],
    onOpenDay: openDay
  }), activeTab === "calendar" && /*#__PURE__*/React.createElement(CalendarPanel, {
    calendar: calendar,
    monthBusy: monthBusy,
    onPrevious: () => setCalendarCursor(current => new Date(current.getFullYear(), current.getMonth() - 1, 1)),
    onNext: () => setCalendarCursor(current => new Date(current.getFullYear(), current.getMonth() + 1, 1)),
    onOpenDay: openDay
  }), activeTab === "queue" && /*#__PURE__*/React.createElement(QueuePanel, {
    students: queue,
    canEdit: canEdit,
    onAdd: () => openStudentEditor(null),
    onEdit: student => openStudentEditor(student),
    vacations: dashboard?.vacations || []
  }), activeTab === "holidays" && /*#__PURE__*/React.createElement(HolidaysPanel, {
    items: dashboard?.holidays || [],
    canEdit: canEdit,
    draft: newHoliday,
    setDraft: setNewHoliday,
    onSave: () => void saveHoliday(newHoliday),
    onRemove: date => void removeHoliday(date)
  }), activeTab === "vacations" && /*#__PURE__*/React.createElement(VacationsPanel, {
    items: dashboard?.vacations || [],
    students: dashboard?.students || [],
    canEdit: canEdit,
    draft: newVacation,
    setDraft: setNewVacation,
    onSave: () => void saveVacation(newVacation),
    onRemove: id => void removeVacation(id)
  }), activeTab === "users" && isAdmin && /*#__PURE__*/React.createElement(UsersPanel, {
    items: dashboard?.users || [],
    canEdit: isAdmin,
    onNew: () => openUserEditor(null),
    onEdit: user => openUserEditor(user),
    onRemove: id => void removeUser(id)
  }))), activeTab === "today" ? /*#__PURE__*/React.createElement("aside", {
    className: "today-aside"
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Pr\xF3ximos dias",
    icon: /*#__PURE__*/React.createElement(Clock3, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-list"
  }, upcoming.slice(0, 10).map(item => /*#__PURE__*/React.createElement("button", {
    key: item.id,
    type: "button",
    onClick: () => openDay(item.date),
    className: "upcoming-card"
  }, /*#__PURE__*/React.createElement(Avatar, {
    student: item.student || undefined,
    size: "md"
  }), /*#__PURE__*/React.createElement("div", {
    className: "upcoming-card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "upcoming-card-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "upcoming-card-name"
  }, item.student?.name || "Sem colaborador"), /*#__PURE__*/React.createElement("div", {
    className: "upcoming-card-product"
  }, displayProduct(item.product))), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-xs text-zinc-400"
  }, formatDateBR(item.date), "  -  ", item.weekday), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 truncate text-xs text-zinc-500"
  }, formatPhone(item.student?.phone || item.student?.phoneRaw || "") || "Sem telefone")))), !upcoming.length ? /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Sem pr\xF3ximos dias planejados."
  }) : null)), /*#__PURE__*/React.createElement(Panel, {
    title: "Fila ativa",
    icon: /*#__PURE__*/React.createElement(Users, {
      className: "h-4 w-4"
    }),
    action: /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => openStudentEditor(null),
      className: "inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10"
    }, /*#__PURE__*/React.createElement(Plus, {
      className: "h-3.5 w-3.5"
    }), "Novo")
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-list"
  }, activeStudents.map((student, index) => {
    const vacation = studentVacationPeriod(student.id, dashboard?.vacations || [], todayKey());
    return /*#__PURE__*/React.createElement("button", {
      key: student.id,
      type: "button",
      onClick: () => openStudentEditor(student),
      className: classNames("queue-card", student.active ? "queue-card-active" : "queue-card-muted", vacation ? "ring-1 ring-amber-500/20" : "")
    }, /*#__PURE__*/React.createElement("div", {
      className: "queue-card-index"
    }, index + 1), /*#__PURE__*/React.createElement(Avatar, {
      student: student,
      size: "sm"
    }), /*#__PURE__*/React.createElement("div", {
      className: "queue-card-body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "queue-card-name"
    }, student.name), /*#__PURE__*/React.createElement("div", {
      className: "mt-1 flex flex-wrap gap-2 text-[11px]"
    }, /*#__PURE__*/React.createElement("span", {
      className: "rounded-full border border-white/10 bg-black/25 px-2 py-0.5 text-zinc-300"
    }, student.active ? student.order > 0 ? `Ordem ${student.order}` : "Sem ordem" : "Inativo"), vacation ? /*#__PURE__*/React.createElement("span", {
      className: "rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-amber-200"
    }, "F\xE9rias") : null), vacation ? /*#__PURE__*/React.createElement("div", {
      className: "queue-vacation-note"
    }, vacationPeriodLabel(vacation)) : null));
  }), inactiveStudents.length ? /*#__PURE__*/React.createElement("div", {
    className: "mt-2 overflow-hidden rounded-xl border border-white/10 bg-white/5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "border-b border-white/10 px-3 py-3 text-xs uppercase tracking-[0.24em] text-zinc-500"
  }, "Inativos"), /*#__PURE__*/React.createElement("div", {
    className: "grid gap-2 p-3"
  }, inactiveStudents.map(student => /*#__PURE__*/React.createElement("button", {
    key: student.id,
    type: "button",
    onClick: () => openStudentEditor(student),
    className: "flex items-center gap-3 rounded-xl border border-dashed border-white/10 bg-black/20 p-3 text-left opacity-75 transition hover:border-white/20 hover:bg-white/5"
  }, /*#__PURE__*/React.createElement(Avatar, {
    student: student,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "truncate text-sm font-semibold text-zinc-50"
  }, student.name), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-xs text-zinc-400"
  }, "Inativo")))))) : null))) : null), banner ? /*#__PURE__*/React.createElement("div", {
    className: "fixed bottom-4 left-1/2 z-[210] -translate-x-1/2"
  }, /*#__PURE__*/React.createElement("div", {
    className: classNames("max-w-[calc(100vw-2rem)] rounded-full border px-4 py-3 text-sm shadow-soft", banner.kind === "success" ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-100" : "border-rose-500/20 bg-rose-500/15 text-rose-100")
  }, banner.text)) : null, busyLabel ? /*#__PURE__*/React.createElement(LoadingLayer, {
    label: busyLabel
  }) : null, authBusy ? /*#__PURE__*/React.createElement(LoadingLayer, {
    label: "Processando..."
  }) : null, actionBusy ? /*#__PURE__*/React.createElement(LoadingLayer, {
    label: "Salvando altera\xE7\xF5es..."
  }) : null, /*#__PURE__*/React.createElement(Dialog, {
    open: Boolean(dayModalDate),
    wide: true,
    title: selectedDate ? `${formatDateBR(selectedDate)}  -  ${weekdayLabel(selectedDate)}` : "Dia",
    subtitle: calendarDay?.holiday || currentHoliday?.name || "",
    onClose: () => setDayModalDate("")
  }, /*#__PURE__*/React.createElement("div", {
    className: "day-modal-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "day-modal-main"
  }, /*#__PURE__*/React.createElement(DayBoard, {
    dateKey: selectedDate,
    items: calendarDay?.responsibilities || [],
    canEdit: canEdit,
    onLaunch: recordDelivery
  })), /*#__PURE__*/React.createElement("div", {
    className: "day-modal-side"
  }, /*#__PURE__*/React.createElement(FormCard, {
    title: "Adicionar item extra",
    icon: /*#__PURE__*/React.createElement(Plus, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement(ExtraLaunchForm, {
    dateKey: selectedDate,
    products: products,
    students: dashboard?.students || [],
    canEdit: canEdit,
    value: todayExtra,
    setValue: setTodayExtra,
    onSubmit: payload => recordDelivery(selectedDate, payload.studentId, payload.product, payload.status)
  })), /*#__PURE__*/React.createElement(FormCard, {
    title: "Resumo do dia",
    icon: /*#__PURE__*/React.createElement(Bell, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "day-modal-summary"
  }, /*#__PURE__*/React.createElement("div", {
    className: "day-modal-summary-row"
  }, /*#__PURE__*/React.createElement("span", null, "Feriado"), /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-3 py-1 text-xs", currentHoliday ? "border-amber-500/20 bg-amber-500/10 text-amber-200" : "border-white/10 bg-black/20 text-zinc-400")
  }, currentHoliday?.name || "Não")), /*#__PURE__*/React.createElement("div", {
    className: "day-modal-summary-row"
  }, /*#__PURE__*/React.createElement("span", null, "Itens"), /*#__PURE__*/React.createElement("span", {
    className: "text-zinc-100"
  }, calendarDay?.responsibilities.length || 0))))))), /*#__PURE__*/React.createElement(Dialog, {
    open: studentModalOpen,
    title: editingStudent ? "Editar colaborador" : "Novo colaborador",
    subtitle: "Use este cadastro para ajustar ordem, foto, telefone e status na fila.",
    onClose: () => {
      setStudentModalOpen(false);
      setEditingStudent(null);
      setStudentPhotoFile(null);
      setStudentPhotoPreview("");
    }
  }, /*#__PURE__*/React.createElement(StudentEditor, {
    draft: studentDraft,
    setDraft: setStudentDraft,
    preview: studentPhotoPreview,
    setPreview: setStudentPhotoPreview,
    setPhotoFile: setStudentPhotoFile,
    onSave: () => void saveStudent(studentDraft, studentPhotoFile),
    canEdit: canEdit,
    editingStudent: editingStudent
  })), /*#__PURE__*/React.createElement(Dialog, {
    open: userModalOpen,
    title: editingUser ? "Editar usuário" : "Novo usuário",
    subtitle: "Controle quem pode visualizar, editar ou administrar.",
    onClose: () => {
      setUserModalOpen(false);
      setEditingUser(null);
    }
  }, /*#__PURE__*/React.createElement(UserEditor, {
    draft: userDraft,
    setDraft: setUserDraft,
    canEdit: isAdmin,
    onSave: () => void saveUser(userDraft)
  })));
}
function Metric({
  label,
  value
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-white/10 bg-black/20 px-3 py-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] uppercase tracking-[0.24em] text-zinc-500"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-sm font-medium text-zinc-50"
  }, value));
}
function StatCard({
  title,
  value,
  detail,
  icon
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-4 sm:gap-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex min-w-0 items-start gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-100 sm:h-16 sm:w-16"
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "mt-2 text-xl font-semibold leading-tight text-zinc-50 sm:text-2xl"
  }, value))))), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-400 sm:px-5 sm:py-4"
  }, detail));
}
function Panel({
  title,
  icon,
  action,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-3 p-4 sm:gap-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex min-w-0 items-center gap-3"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300"
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    className: "truncate text-lg font-semibold text-zinc-50 sm:text-xl"
  }, title)), action), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-white/10 p-4 sm:p-5"
  }, children));
}
function FormCard({
  title,
  icon,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "overflow-hidden rounded-xl border border-white/10 bg-black/20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 p-4"
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400"
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    className: "text-lg font-semibold text-zinc-50"
  }, title)), /*#__PURE__*/React.createElement("div", {
    className: "border-t border-white/10 p-4"
  }, children));
}
function EmptyHint({
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-dashed border-white/10 bg-black/20 px-4 py-6 text-center text-sm text-zinc-400"
  }, text);
}
function Avatar({
  student,
  size = "sm"
}) {
  const dim = size === "lg" ? "h-14 w-14" : size === "md" ? "h-11 w-11" : "h-9 w-9";
  const text = size === "lg" ? "text-sm" : "text-xs";
  const src = student?.photo || "";
  if (src) {
    return /*#__PURE__*/React.createElement("img", {
      src: `/${src.replace(/^\/+/, "")}`,
      alt: student?.name || "Colaborador",
      className: classNames(dim, "shrink-0 rounded-full border border-sky-500/35 object-cover")
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    className: classNames(dim, "shrink-0 rounded-full border border-white/10 bg-white/8 grid place-items-center font-semibold text-zinc-100")
  }, /*#__PURE__*/React.createElement("span", {
    className: text
  }, initials(student?.name)));
}
function TodayPanel({
  items,
  dateKey,
  canEdit,
  students,
  products,
  onLaunch,
  onOpenDay,
  todayExtra,
  setTodayExtra,
  onAddExtra
}) {
  const primary = items.find(item => item.student) || items[0] || null;
  const primaryStudent = primary?.student || null;
  const primaryPhoto = primaryStudent?.photo || "";
  return /*#__PURE__*/React.createElement("div", {
    className: "today-panel-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Dia"), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 text-xl font-semibold text-zinc-50 sm:text-2xl"
  }, formatDateBR(dateKey)), /*#__PURE__*/React.createElement("div", {
    className: "mt-7 text-sm text-zinc-400"
  }, "Colaborador"), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement(Avatar, {
    student: primaryStudent || undefined,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 truncate text-xl font-semibold text-zinc-50 sm:text-2xl"
  }, primaryStudent?.name || "Sem colaborador")))), /*#__PURE__*/React.createElement("div", {
    className: "overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "border-b border-white/10 p-4 text-sm text-zinc-400 sm:p-5"
  }, "Foto"), /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-5"
  }, primaryPhoto ? /*#__PURE__*/React.createElement("img", {
    src: `/${primaryPhoto.replace(/^\/+/, "")}`,
    alt: primaryStudent?.name || "Colaborador",
    className: "max-h-[360px] w-full rounded-lg object-cover sm:max-w-sm"
  }) : /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Sem foto cadastrada para o colaborador de hoje."
  })))), /*#__PURE__*/React.createElement("div", {
    className: "card-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3 p-4 sm:p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xl font-semibold text-zinc-50 sm:text-2xl"
  }, "A boa"), /*#__PURE__*/React.createElement("span", {
    className: "rounded-lg bg-zinc-400 px-2 py-0.5 text-sm font-semibold text-[#171717]"
  }, items.length)), items.length ? /*#__PURE__*/React.createElement("div", {
    className: "max-w-full overflow-x-auto border-y border-white/10"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full table-fixed text-left"
  }, /*#__PURE__*/React.createElement("thead", {
    className: "bg-white/[0.03] text-xs text-zinc-100 sm:text-sm"
  }, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    className: "border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4"
  }, "Data"), /*#__PURE__*/React.createElement("th", {
    className: "border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4"
  }, "Produto"), /*#__PURE__*/React.createElement("th", {
    className: "border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4"
  }, "Fez?"), /*#__PURE__*/React.createElement("th", {
    className: "border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4"
  }, "Colaborador"), /*#__PURE__*/React.createElement("th", {
    className: "px-2 py-3 font-semibold sm:px-4 sm:py-4"
  }, "A\xE7\xF5es"))), /*#__PURE__*/React.createElement("tbody", null, items.map(item => /*#__PURE__*/React.createElement("tr", {
    key: item.key,
    className: "border-t border-white/10 text-xs sm:text-sm"
  }, /*#__PURE__*/React.createElement("td", {
    className: "break-words px-2 py-3 font-semibold text-zinc-50 sm:px-4 sm:py-4"
  }, formatDateBR(item.date)), /*#__PURE__*/React.createElement("td", {
    className: "break-words px-2 py-3 sm:px-4 sm:py-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: classNames("inline-flex max-w-full rounded-full border px-2 py-1 text-[11px] font-medium sm:px-2.5 sm:text-[12px]", productTone(item.product))
  }, displayProduct(item.product))), /*#__PURE__*/React.createElement("td", {
    className: "break-words px-2 py-3 sm:px-4 sm:py-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: classNames("font-semibold", item.record?.status === "Sim" ? "text-emerald-400" : item.record?.status === "Não" ? "text-rose-300" : "text-zinc-400")
  }, item.record?.status || "Pendente")), /*#__PURE__*/React.createElement("td", {
    className: "break-words px-2 py-3 sm:px-4 sm:py-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex min-w-0 flex-col gap-2 font-semibold text-zinc-50 sm:flex-row sm:items-center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    student: item.student || undefined,
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    className: "min-w-0 break-words"
  }, item.student?.name || "Sem colaborador"))), /*#__PURE__*/React.createElement("td", {
    className: "px-2 py-3 sm:px-4 sm:py-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col gap-2 sm:flex-row sm:items-center"
  }, canEdit ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onLaunch(item.student?.id || "", item.product, "Sim"),
    className: "inline-flex h-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 text-xs text-emerald-100 transition hover:bg-emerald-500/20 sm:h-9 sm:px-3",
    disabled: !item.student
  }, "Sim"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onLaunch(item.student?.id || "", item.product, "Não"),
    className: "inline-flex h-8 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 text-xs text-rose-100 transition hover:bg-rose-500/20 sm:h-9 sm:px-3",
    disabled: !item.student
  }, "N\xE3o")) : null))))))) : /*#__PURE__*/React.createElement("div", {
    className: "border-y border-white/10 p-5"
  }, /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Nenhum lan\xE7amento para hoje."
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex justify-end gap-6 p-4 text-sm font-semibold text-sky-400 sm:p-5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onOpenDay(dateKey),
    className: "transition hover:text-sky-300"
  }, "Expandir"))), /*#__PURE__*/React.createElement(Panel, {
    title: "Lan\xE7ar extra",
    icon: /*#__PURE__*/React.createElement(Plus, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement(ExtraLaunchForm, {
    dateKey: dateKey,
    products: products,
    students: students,
    canEdit: canEdit,
    value: todayExtra,
    setValue: setTodayExtra,
    onSubmit: onAddExtra,
    compact: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-zinc-400"
  }, "Use esta \xE1rea para registrar quando outra pessoa trouxe o p\xE3o ou quando apareceu um produto fora da escala."))));
}
function ExtraLaunchForm({
  dateKey,
  products,
  students,
  canEdit,
  value,
  setValue,
  onSubmit,
  compact = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "form-stack"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Colaborador"
  }, /*#__PURE__*/React.createElement("select", {
    value: value.studentId,
    onChange: event => setValue(current => ({
      ...current,
      studentId: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Selecione"), students.map(student => /*#__PURE__*/React.createElement("option", {
    key: student.id,
    value: student.id
  }, student.name)))), /*#__PURE__*/React.createElement(Field, {
    label: "Produto"
  }, /*#__PURE__*/React.createElement("input", {
    value: value.product,
    onChange: event => setValue(current => ({
      ...current,
      product: event.target.value
    })),
    list: "product-suggestions",
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "P\xE3o"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Status"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, ["Sim", "Não"].map(status => /*#__PURE__*/React.createElement("button", {
    key: status,
    type: "button",
    disabled: !canEdit,
    onClick: () => setValue(current => ({
      ...current,
      status
    })),
    className: classNames("inline-flex h-11 items-center justify-center rounded-xl border text-sm transition", value.status === status ? status === "Sim" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100" : "border-rose-500/30 bg-rose-500/10 text-rose-100" : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/8")
  }, status)))), !compact ? /*#__PURE__*/React.createElement(Field, {
    label: "Observa\xE7\xE3o"
  }, /*#__PURE__*/React.createElement("textarea", {
    value: value.notes,
    onChange: event => setValue(current => ({
      ...current,
      notes: event.target.value
    })),
    disabled: !canEdit,
    rows: 3,
    className: "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "Opcional"
  })) : null, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !canEdit,
    onClick: () => onSubmit(value),
    className: "inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
  }, /*#__PURE__*/React.createElement(Save, {
    className: "h-4 w-4"
  }), "Lan\xE7ar"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-500"
  }, formatDateBR(dateKey), "  -  ", weekdayLabel(dateKey))), /*#__PURE__*/React.createElement("datalist", {
    id: "product-suggestions"
  }, products.map(product => /*#__PURE__*/React.createElement("option", {
    key: product,
    value: displayProduct(product)
  }))));
}
function DayBoard({
  dateKey,
  items,
  canEdit,
  onLaunch
}) {
  return /*#__PURE__*/React.createElement(Panel, {
    title: "Responsabilidades do dia",
    icon: /*#__PURE__*/React.createElement(CalendarDays, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, items.length ? items.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.key,
    className: "rounded-2xl border border-white/10 bg-black/20 p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "responsibility-card-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement(Avatar, {
    student: item.student || undefined,
    size: "md"
  }), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-2.5 py-1 text-[11px]", productTone(item.product))
  }, displayProduct(item.product)), /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-2.5 py-1 text-[11px]", badgeTone(item.record?.status || "Pendente"))
  }, item.record?.status || "Pendente"), /*#__PURE__*/React.createElement("span", {
    className: "rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-400"
  }, item.type)), /*#__PURE__*/React.createElement("div", {
    className: "mt-2 truncate text-lg font-semibold text-zinc-50"
  }, item.student?.name || "Sem colaborador"), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-sm text-zinc-400"
  }, item.message || "Sem observações"))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, canEdit ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onLaunch(dateKey, item.student?.id || "", item.product, "Sim"),
    disabled: !item.student,
    className: "inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 text-sm text-emerald-100 transition hover:bg-emerald-500/20"
  }, /*#__PURE__*/React.createElement(CircleCheckBig, {
    className: "h-4 w-4"
  }), "Sim"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onLaunch(dateKey, item.student?.id || "", item.product, "Não"),
    disabled: !item.student,
    className: "inline-flex h-10 items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 text-sm text-rose-100 transition hover:bg-rose-500/20"
  }, /*#__PURE__*/React.createElement(Circle, {
    className: "h-4 w-4"
  }), "N\xE3o")) : null)))) : /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Nenhuma responsabilidade encontrada para esta data."
  })));
}
function CalendarPanel({
  calendar,
  monthBusy,
  onPrevious,
  onNext,
  onOpenDay
}) {
  const days = calendar?.days || [];
  const leadingBlanks = days.length ? new Date(`${days[0].date}T00:00:00`).getDay() : 0;
  const weekHeaders = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
  return /*#__PURE__*/React.createElement("div", {
    className: "page-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Calend\xE1rio"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-semibold text-zinc-50"
  }, calendar ? formatMonthLabel(new Date(calendar.year, calendar.month - 1, 1)) : "Calendário")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onPrevious,
    className: "inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(ChevronLeft, {
    className: "h-4 w-4"
  }), "M\xEAs anterior"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onNext,
    className: "inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
  }, "Pr\xF3ximo m\xEAs", /*#__PURE__*/React.createElement(ChevronRight, {
    className: "h-4 w-4"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "calendar-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "calendar-weekdays"
  }, weekHeaders.map(day => /*#__PURE__*/React.createElement("div", {
    key: day,
    className: "py-2"
  }, day))), /*#__PURE__*/React.createElement("div", {
    className: "calendar-days"
  }, Array.from({
    length: leadingBlanks
  }).map((_, index) => /*#__PURE__*/React.createElement("div", {
    key: `blank-${index}`,
    className: "min-h-[124px] rounded-2xl border border-dashed border-white/5 bg-white/2"
  })), days.map(day => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: day.date,
    onClick: () => onOpenDay(day.date),
    className: classNames("min-h-[124px] rounded-2xl border p-3 text-left transition", day.holiday ? "border-amber-500/30 bg-amber-500/10" : "border-white/10 bg-white/5 hover:bg-white/8")
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-lg font-semibold text-zinc-50"
  }, day.day), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, day.weekday)), day.holiday ? /*#__PURE__*/React.createElement("span", {
    className: "rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-200"
  }, "Feriado") : null), /*#__PURE__*/React.createElement("div", {
    className: "calendar-chip-list"
  }, day.responsibilities.slice(0, 3).map(item => /*#__PURE__*/React.createElement("div", {
    key: item.key,
    className: "rounded-xl border border-white/10 bg-black/20 px-2.5 py-2 text-xs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-2 py-0.5", productTone(item.product))
  }, displayProduct(item.product)), /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-2 py-0.5", badgeTone(item.record?.status || "Pendente"))
  }, item.record?.status || "Pendente")), /*#__PURE__*/React.createElement("div", {
    className: "mt-2 truncate text-zinc-100"
  }, item.student?.name || "Sem colaborador"))), day.responsibilities.length > 3 ? /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-500"
  }, "+", day.responsibilities.length - 3, " itens") : null, !day.responsibilities.length ? /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-500"
  }, "Sem itens") : null))))), monthBusy ? /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-400"
  }, "Atualizando calend\xE1rio...") : null);
}
function HistoryPanel({
  history,
  onOpenDay
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "page-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Hist\xF3rico"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-semibold text-zinc-50"
  }, "Registros lan\xE7ados")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400"
  }, history.length, " datas")), /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, history.map(group => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: group.date,
    onClick: () => onOpenDay(group.date),
    className: "history-group-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "history-group-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-base font-semibold text-zinc-50"
  }, formatDateBR(group.date)), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, weekdayLabel(group.date))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
  }, group.count, " registros")), /*#__PURE__*/React.createElement("div", {
    className: "history-items"
  }, group.items.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.id,
    className: "rounded-2xl border border-white/10 bg-white/5 p-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-2 py-0.5 text-[11px]", productTone(item.product))
  }, displayProduct(item.product)), /*#__PURE__*/React.createElement("span", {
    className: classNames("rounded-full border px-2 py-0.5 text-[11px]", badgeTone(item.status))
  }, item.status)), /*#__PURE__*/React.createElement("div", {
    className: "mt-2 text-sm font-medium text-zinc-50"
  }, item.student?.name || "Sem colaborador"), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-xs text-zinc-400"
  }, item.notes || "Sem observação")))))), !history.length ? /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Sem hist\xF3rico ainda."
  }) : null));
}
function QueuePanel({
  students,
  canEdit,
  onAdd,
  onEdit,
  vacations
}) {
  const active = students.filter(student => student.active);
  const inactive = students.filter(student => !student.active);
  return /*#__PURE__*/React.createElement("div", {
    className: "page-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Fila"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-semibold text-zinc-50"
  }, "Colaboradores e ajustes")), canEdit ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAdd,
    className: "inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "h-4 w-4"
  }), "Novo colaborador") : null), /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, active.map((student, index) => {
    const vacation = studentVacationPeriod(student.id, vacations, todayKey());
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: student.id,
      onClick: () => onEdit(student),
      className: "flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/8"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-8 text-center text-sm font-semibold text-zinc-300"
    }, index + 1), /*#__PURE__*/React.createElement(Avatar, {
      student: student,
      size: "md"
    }), /*#__PURE__*/React.createElement("div", {
      className: "min-w-0 flex-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "truncate text-sm font-semibold text-zinc-50"
    }, student.name), vacation ? /*#__PURE__*/React.createElement("span", {
      className: "rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-200"
    }, "F\xE9rias") : null), /*#__PURE__*/React.createElement("div", {
      className: "mt-1 flex flex-wrap gap-2 text-[11px] text-zinc-400"
    }, /*#__PURE__*/React.createElement("span", {
      className: "rounded-full border border-white/10 bg-black/20 px-2 py-0.5"
    }, student.order > 0 ? `Ordem ${student.order}` : "Sem ordem"), /*#__PURE__*/React.createElement("span", {
      className: "rounded-full border border-white/10 bg-black/20 px-2 py-0.5"
    }, formatPhone(student.phoneRaw || student.phone || "") || "Sem telefone"), /*#__PURE__*/React.createElement("span", {
      className: classNames("rounded-full border px-2 py-0.5", student.active ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200" : "border-rose-500/20 bg-rose-500/10 text-rose-200")
    }, student.active ? "Ativo" : "Inativo")), vacation ? /*#__PURE__*/React.createElement("div", {
      className: "queue-vacation-note"
    }, vacationPeriodLabel(vacation)) : null));
  })), inactive.length ? /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-white/10 bg-black/20 p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-3 text-xs uppercase tracking-[0.24em] text-zinc-500"
  }, "Inativos"), /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, inactive.map(student => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: student.id,
    onClick: () => onEdit(student),
    className: "flex items-center gap-3 rounded-xl border border-dashed border-white/10 bg-white/5 p-3 text-left opacity-80 transition hover:bg-white/8"
  }, /*#__PURE__*/React.createElement(Avatar, {
    student: student,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "min-w-0 flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "truncate text-sm font-semibold text-zinc-50"
  }, student.name), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-400"
  }, "Inativo")))))) : null);
}
function HolidaysPanel({
  items,
  canEdit,
  draft,
  setDraft,
  onSave,
  onRemove
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "responsive-split"
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Feriados",
    icon: /*#__PURE__*/React.createElement(CalendarRange, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, items.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.date,
    className: "record-row"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-semibold text-zinc-50"
  }, formatDateBR(item.date)), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, item.name)), canEdit ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onRemove(item.date),
    className: "inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(Trash2, {
    className: "h-3.5 w-3.5"
  }), "Remover") : null)), !items.length ? /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Nenhum feriado cadastrado."
  }) : null)), /*#__PURE__*/React.createElement(Panel, {
    title: "Novo feriado",
    icon: /*#__PURE__*/React.createElement(Plus, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-stack"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Data"
  }, /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: draft.date,
    onChange: event => setDraft(current => ({
      ...current,
      date: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Nome"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.name,
    onChange: event => setDraft(current => ({
      ...current,
      name: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "Dia do Trabalhador"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !canEdit,
    onClick: onSave,
    className: "inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
  }, /*#__PURE__*/React.createElement(Save, {
    className: "h-4 w-4"
  }), "Salvar feriado"))));
}
function VacationsPanel({
  items,
  students,
  canEdit,
  draft,
  setDraft,
  onSave,
  onRemove
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "responsive-split"
  }, /*#__PURE__*/React.createElement(Panel, {
    title: "Per\xEDodos de f\xE9rias",
    icon: /*#__PURE__*/React.createElement(MoonStar, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, items.map(item => /*#__PURE__*/React.createElement("div", {
    key: item.id,
    className: "record-row record-row-start"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-semibold text-zinc-50"
  }, item.student?.name || item.studentId), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-sm text-zinc-400"
  }, formatDateBR(item.startDate), " at\xE9 ", formatDateBR(item.endDate)), item.notes ? /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-sm text-zinc-500"
  }, item.notes) : null), canEdit ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onRemove(item.id),
    className: "inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(Trash2, {
    className: "h-3.5 w-3.5"
  }), "Remover") : null)), !items.length ? /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Nenhuma f\xE9rias cadastrada."
  }) : null)), /*#__PURE__*/React.createElement(Panel, {
    title: "Nova f\xE9rias",
    icon: /*#__PURE__*/React.createElement(Plus, {
      className: "h-4 w-4"
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-stack"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Colaborador"
  }, /*#__PURE__*/React.createElement("select", {
    value: draft.studentId,
    onChange: event => setDraft(current => ({
      ...current,
      studentId: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Selecione"), students.map(student => /*#__PURE__*/React.createElement("option", {
    key: student.id,
    value: student.id
  }, student.name)))), /*#__PURE__*/React.createElement("div", {
    className: "date-range-grid"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "In\xEDcio"
  }, /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: draft.startDate,
    onChange: event => setDraft(current => ({
      ...current,
      startDate: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Fim"
  }, /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: draft.endDate,
    onChange: event => setDraft(current => ({
      ...current,
      endDate: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "Observa\xE7\xE3o"
  }, /*#__PURE__*/React.createElement("textarea", {
    value: draft.notes,
    onChange: event => setDraft(current => ({
      ...current,
      notes: event.target.value
    })),
    disabled: !canEdit,
    rows: 3,
    className: "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "Opcional"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !canEdit,
    onClick: onSave,
    className: "inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
  }, /*#__PURE__*/React.createElement(Save, {
    className: "h-4 w-4"
  }), "Salvar f\xE9rias"))));
}
function UsersPanel({
  items,
  canEdit,
  onNew,
  onEdit,
  onRemove
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "page-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-zinc-400"
  }, "Usu\xE1rios"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl font-semibold text-zinc-50"
  }, "Quem pode ver e alterar")), canEdit ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onNew,
    className: "inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(Plus, {
    className: "h-4 w-4"
  }), "Novo usu\xE1rio") : null), /*#__PURE__*/React.createElement("div", {
    className: "item-list"
  }, items.map(user => /*#__PURE__*/React.createElement("div", {
    key: user.id,
    className: "record-row"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-semibold text-zinc-50"
  }, user.name), /*#__PURE__*/React.createElement("div", {
    className: "mt-1 text-sm text-zinc-400"
  }, user.username)), /*#__PURE__*/React.createElement("div", {
    className: "record-actions"
  }, /*#__PURE__*/React.createElement("span", {
    className: "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
  }, user.role === "admin" ? "Administrador" : user.role === "editor" ? "Pode alterar" : "Somente visualizar"), canEdit ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onEdit(user),
    className: "inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10"
  }, /*#__PURE__*/React.createElement(PencilLine, {
    className: "h-3.5 w-3.5"
  }), "Editar"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onRemove(user.id),
    className: "inline-flex h-9 items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 text-xs text-rose-100 transition hover:bg-rose-500/20"
  }, /*#__PURE__*/React.createElement(Trash2, {
    className: "h-3.5 w-3.5"
  }), "Remover")) : null))), !items.length ? /*#__PURE__*/React.createElement(EmptyHint, {
    text: "Nenhum usu\xE1rio cadastrado."
  }) : null));
}
function StudentEditor({
  draft,
  setDraft,
  preview,
  setPreview,
  setPhotoFile,
  onSave,
  canEdit,
  editingStudent
}) {
  const inputRef = React.useRef(null);
  async function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPreview(URL.createObjectURL(file));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "editor-layout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[28px] border border-white/10 bg-black/20 p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-4 flex items-center justify-center"
  }, preview ? /*#__PURE__*/React.createElement("img", {
    src: preview.startsWith("blob:") ? preview : `/${preview.replace(/^\/+/, "")}`,
    alt: "Pr\xE9via",
    className: "h-48 w-48 rounded-3xl border border-white/10 object-cover"
  }) : /*#__PURE__*/React.createElement("div", {
    className: "grid h-48 w-48 place-items-center rounded-3xl border border-dashed border-white/10 bg-white/5 text-4xl font-semibold text-zinc-100"
  }, initials(draft.name))), /*#__PURE__*/React.createElement("div", {
    className: "form-stack form-stack-tight"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !canEdit,
    onClick: () => inputRef.current?.click(),
    className: "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
  }, /*#__PURE__*/React.createElement(Upload, {
    className: "h-4 w-4"
  }), "Substituir foto"), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "file",
    accept: "image/png,image/jpeg,image/webp",
    className: "hidden",
    onChange: handlePhotoChange
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-500"
  }, draft.photo || "Nenhuma foto cadastrada")))), /*#__PURE__*/React.createElement("div", {
    className: "form-stack"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Nome"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.name,
    onChange: event => setDraft(current => ({
      ...current,
      name: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "Nome"
  })), /*#__PURE__*/React.createElement("div", {
    className: "date-range-grid"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Ordem"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.order,
    onChange: event => setDraft(current => ({
      ...current,
      order: event.target.value
    })),
    disabled: !canEdit,
    inputMode: "numeric",
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "0"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Telefone"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.phone,
    onChange: event => setDraft(current => ({
      ...current,
      phone: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "+55 (12) 34567-8912"
  }))), /*#__PURE__*/React.createElement(Field, {
    label: "E-mail"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.email,
    onChange: event => setDraft(current => ({
      ...current,
      email: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "nome@empresa.com"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("label", {
    className: "inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: draft.active,
    onChange: event => setDraft(current => ({
      ...current,
      active: event.target.checked
    })),
    disabled: !canEdit
  }), "Ativo na fila"), editingStudent ? /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-zinc-500"
  }, "ID ", editingStudent.id) : null), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !canEdit,
    onClick: onSave,
    className: "inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
  }, /*#__PURE__*/React.createElement(Save, {
    className: "h-4 w-4"
  }), "Salvar colaborador")));
}
function UserEditor({
  draft,
  setDraft,
  canEdit,
  onSave
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "grid gap-4"
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Nome"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.name,
    onChange: event => setDraft(current => ({
      ...current,
      name: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "Nome exibido"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Usu\xE1rio"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.username,
    onChange: event => setDraft(current => ({
      ...current,
      username: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "usuario"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Perfil"
  }, /*#__PURE__*/React.createElement("select", {
    value: draft.role,
    onChange: event => setDraft(current => ({
      ...current,
      role: event.target.value
    })),
    disabled: !canEdit,
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
  }, /*#__PURE__*/React.createElement("option", {
    value: "viewer"
  }, "Somente visualizar"), /*#__PURE__*/React.createElement("option", {
    value: "editor"
  }, "Pode alterar"), /*#__PURE__*/React.createElement("option", {
    value: "admin"
  }, "Administrador"))), /*#__PURE__*/React.createElement(Field, {
    label: "Senha"
  }, /*#__PURE__*/React.createElement("input", {
    value: draft.password,
    onChange: event => setDraft(current => ({
      ...current,
      password: event.target.value
    })),
    disabled: !canEdit,
    type: "password",
    className: "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40",
    placeholder: "Deixe em branco para manter a senha"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !canEdit,
    onClick: onSave,
    className: "inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
  }, /*#__PURE__*/React.createElement(Save, {
    className: "h-4 w-4"
  }), "Salvar usu\xE1rio"));
}
async function fileToDataUrl(file) {
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler imagem"));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}
const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(/*#__PURE__*/React.createElement(App, null));
}