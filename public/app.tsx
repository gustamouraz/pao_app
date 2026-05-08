const React = window.React as any;
const ReactDOM = window.ReactDOM as any;
const LucideReact = (window as any).LucideReact || (window as any).lucideReact || {};
const { createPortal } = ReactDOM;
function fallbackPath(name: string) {
  const paths: Record<string, string[]> = {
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
    X: ["M18 6 6 18", "M6 6l12 12"],
  };
  return paths[name] || paths.Circle;
}

const FallbackIcon = ({ className = "", name = "", label = "" }: { label?: string; className?: string; name?: string }) =>
  React.createElement(
    "svg",
    {
      className: `${className} fallback-svg-icon`,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
    },
    fallbackPath(name).map((d, index) => React.createElement("path", { key: index, d })),
  );
const icon = (name: string, label: string) => LucideReact[name] || ((props: any) => React.createElement(FallbackIcon, { ...props, name, label }));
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

type AuthUser = {
  id: string;
  username: string;
  name: string;
  role: "viewer" | "editor" | "admin";
  canEdit: boolean;
  canManageUsers: boolean;
};

type AuthStatus = {
  authenticated: boolean;
  bootstrapRequired: boolean;
  user: AuthUser | null;
};

type Health = { ok: boolean; source: string; students: number; classes: number };

type Student = {
  id: string;
  name: string;
  order: number;
  active: boolean;
  phoneRaw?: string | number;
  phone?: string;
  email?: string;
  photo?: string;
  vacation?: boolean;
};

type Responsibility = {
  key: string;
  date: string;
  weekday: string;
  product: string;
  type: "scale" | "fixed-friday" | "extra" | "history";
  student: Student | null;
  classId: string;
  message: string;
  record?: DeliveryRecord | null;
};

type DeliveryRecord = {
  id: string;
  date: string;
  studentId: string;
  product: string;
  status: "Sim" | "Não";
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
  student?: Student;
};

type HistoryGroup = {
  date: string;
  count: number;
  items: DeliveryRecord[];
};

type Agenda = {
  today: string;
  nextDate: string;
  activeQueue: Student[];
  upcoming: Array<{
    id: string;
    date: string;
    weekday: string;
    studentId: string;
    student: Student | null;
    product: string;
    type: string;
    breadCalls: Array<DeliveryRecord | null>;
  }>;
  holidays: Array<{ date: string; name: string }>;
  vacations: Array<Vacation>;
  products: string[];
};

type CalendarDay = {
  date: string;
  day: number;
  weekday: string;
  holiday: string;
  isWeekend: boolean;
  responsibilities: Responsibility[];
};

type CalendarMonth = {
  year: number;
  month: number;
  days: CalendarDay[];
};

type Vacation = {
  id: string;
  studentId: string;
  student?: Student | null;
  startDate: string;
  endDate: string;
  notes: string;
};

type User = {
  id: string;
  username: string;
  name: string;
  role: "viewer" | "editor" | "admin";
  canEdit: boolean;
  canManageUsers: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type DashboardData = {
  agenda: Agenda | null;
  today: Responsibility[];
  history: HistoryGroup[];
  students: Student[];
  health: Health | null;
  users: User[];
  holidays: Array<{ date: string; name: string }>;
  vacations: Vacation[];
};

type TabKey = "today" | "history" | "calendar" | "queue" | "holidays" | "vacations" | "users";

type StudentDraft = {
  id?: string;
  name: string;
  order: string;
  active: boolean;
  phone: string;
  email: string;
  photo: string;
};

type UserDraft = {
  id?: string;
  username: string;
  name: string;
  role: "viewer" | "editor" | "admin";
  password: string;
};

type VacationDraft = {
  id?: string;
  studentId: string;
  startDate: string;
  endDate: string;
  notes: string;
};

type HolidayDraft = {
  date: string;
  name: string;
};

type LoginState = {
  username: string;
  password: string;
  name: string;
};

const NAV_ITEMS: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
  { key: "today", label: "Hoje", icon: <Home className="h-4 w-4" /> },
  { key: "history", label: "Histórico", icon: <History className="h-4 w-4" /> },
  { key: "calendar", label: "Calendário", icon: <CalendarDays className="h-4 w-4" /> },
  { key: "queue", label: "Fila", icon: <Users className="h-4 w-4" /> },
  { key: "holidays", label: "Feriados", icon: <CalendarRange className="h-4 w-4" /> },
  { key: "vacations", label: "Férias", icon: <MoonStar className="h-4 w-4" /> },
  { key: "users", label: "Usuários", icon: <ShieldCheck className="h-4 w-4" /> },
];

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
const EXTRA_PRODUCT_SUGGESTIONS = ["Pão", "Pão de Queijo", "Bolo", "Mortadela", "Margarina", "Manteiga", "Presunto", "Coca", "Café", "Salgadinho"];

function classNames(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

function apiUrl(path: string) {
  return path;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(apiUrl(path), {
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    ...init,
  });
  const text = await response.text();
  const payload = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new Error(payload?.error || `Falha em ${path}`);
  }
  return payload as T;
}

const get = <T,>(path: string) => requestJson<T>(path, { method: "GET" });
const post = <T,>(path: string, body: unknown) =>
  requestJson<T>(path, { method: "POST", body: JSON.stringify(body) });
const del = <T,>(path: string) => requestJson<T>(path, { method: "DELETE" });

function digitsOnly(value: string) {
  return value.replace(/\D+/g, "");
}

function formatPhone(value?: string | number | null) {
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

function formatDateBR(key?: string | null) {
  if (!key) return "";
  const date = new Date(`${key}T00:00:00`);
  if (Number.isNaN(date.getTime())) return key;
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(date);
}

function formatMonthLabel(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(date);
}

function weekdayLabel(dateKey: string) {
  const date = new Date(`${dateKey}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long" }).format(date);
}

function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function monthCursorKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function parseMonthCursor(key: string) {
  const [year, month] = key.split("-").map(Number);
  return new Date(year, month - 1, 1);
}

function displayProduct(value?: string | null) {
  const normalized = String(value || "").trim().toLowerCase();
  if (!normalized) return "";
  if (normalized === "pao") return "Pão";
  if (normalized === "pao de queijo") return "Pão de Queijo";
  return String(value);
}

function badgeTone(status?: string) {
  const normalized = String(status || "").toLowerCase();
  if (normalized === "sim") return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
  if (normalized === "não" || normalized === "nao") return "border-rose-500/30 bg-rose-500/10 text-rose-300";
  if (normalized === "pendente") return "border-amber-500/30 bg-amber-500/10 text-amber-300";
  return "border-white/10 bg-white/5 text-zinc-300";
}

function productTone(product: string) {
  const normalized = displayProduct(product).toLowerCase();
  if (normalized === "pão") return "border-sky-500/30 bg-sky-500/10 text-sky-200";
  if (normalized === "pão de queijo") return "border-amber-500/30 bg-amber-500/10 text-amber-200";
  if (normalized.includes("bolo")) return "border-violet-500/30 bg-violet-500/10 text-violet-200";
  if (normalized.includes("coca") || normalized.includes("café")) return "border-cyan-500/30 bg-cyan-500/10 text-cyan-200";
  if (normalized.includes("mortadela") || normalized.includes("presunto")) return "border-rose-500/30 bg-rose-500/10 text-rose-200";
  return "border-white/10 bg-white/5 text-zinc-200";
}

function initials(name?: string | null) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "?";
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function isHolidayDate(holidays: Array<{ date: string; name: string }>, key: string) {
  return holidays.some((holiday) => holiday.date === key);
}

function isInVacationRange(vacation: Vacation, key: string) {
  return key >= vacation.startDate && key <= vacation.endDate;
}

function studentVacationToday(studentId: string, vacations: Vacation[], key: string) {
  return vacations.some((vacation) => vacation.studentId === studentId && isInVacationRange(vacation, key));
}

function studentVacationPeriod(studentId: string, vacations: Vacation[], key: string) {
  return vacations.find((vacation) => vacation.studentId === studentId && isInVacationRange(vacation, key)) || null;
}

function vacationPeriodLabel(vacation: Vacation) {
  return `Em férias de ${formatDateBR(vacation.startDate)} até ${formatDateBR(vacation.endDate)}`;
}

function sortQueue(students: Student[], vacations: Vacation[], key: string) {
  return [...students].sort((left, right) => {
    const leftVac = studentVacationToday(left.id, vacations, key);
    const rightVac = studentVacationToday(right.id, vacations, key);
    const leftOrder = Number(left.order || 0);
    const rightOrder = Number(right.order || 0);
    return (
      Number(!left.active) - Number(!right.active) ||
      Number(leftOrder <= 0) - Number(rightOrder <= 0) ||
      (leftVac === rightVac ? 0 : leftVac ? 1 : -1) ||
      (leftOrder || 9999) - (rightOrder || 9999) ||
      left.name.localeCompare(right.name)
    );
  });
}

function Dialog({
  open,
  title,
  subtitle,
  wide = false,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  wide?: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return createPortal(
    <div
      className="app-dialog-overlay"
      onClick={onClose}
    >
      <div
        className={classNames(
          "app-dialog",
          wide ? "app-dialog-wide" : "",
        )}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="app-dialog-head">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold text-zinc-50">{title}</h3>
            {subtitle ? <p className="mt-1 text-sm text-zinc-400">{subtitle}</p> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-100 transition hover:bg-white/10"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="app-dialog-body">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

function LoadingLayer({ label = "Carregando..." }: { label?: string }) {
  return (
    <div className="fixed inset-0 z-[300] grid place-items-center bg-black/70 px-4">
      <div className="flex flex-col items-center gap-4 rounded-[28px] border border-white/10 bg-[#171717] px-6 py-5 shadow-soft">
        <img src="/loading.gif" alt={label} className="h-40 w-auto max-w-[80vw] rounded-xl object-cover" />
        <div className="text-sm text-zinc-300">{label}</div>
      </div>
    </div>
  );
}

function LoginScreen({
  loading,
  bootstrapRequired,
  error,
  onSubmit,
}: {
  loading: boolean;
  bootstrapRequired: boolean;
  error: string;
  onSubmit: (payload: { username: string; password: string; name?: string }) => void;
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
    onSubmit({ username: username.trim(), password: password.trim(), name: name.trim() });
  };

  const currentError = error || localError;

  return (
    <div className="min-h-screen bg-[#111111] text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.10),_rgba(17,17,17,0.96)_54%)] p-8 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <img src="/pao.png" alt="Pão" className="h-10 w-10 object-contain" />
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">A boa do pão</h1>
                <p className="mt-1 text-sm text-zinc-400">Controle de escala, histórico, férias e lançamentos em tempo real.</p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 text-sm text-zinc-300 sm:grid-cols-2">
              <FeatureCard icon={<Clock3 className="h-4 w-4" />} title="Fluxo diário">
                Hoje, calendário e próximos dias na mesma tela.
              </FeatureCard>
              <FeatureCard icon={<ShieldCheck className="h-4 w-4" />} title="Acesso por perfil">
                Visualização, edição e administração com sessão no servidor.
              </FeatureCard>
              <FeatureCard icon={<HeartHandshake className="h-4 w-4" />} title="Extra e histórico">
                Lançamentos extras, feriados, férias e histórico unificados.
              </FeatureCard>
              <FeatureCard icon={<Sparkles className="h-4 w-4" />} title="Interface nova">
                Tela React nativa, sem iframe e sem carregar em loop.
              </FeatureCard>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-[#171717] p-8 shadow-soft">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <img src="/pao.png" alt="Pão" className="h-7 w-7 object-contain" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold">Entrar</h2>
                <p className="text-sm text-zinc-400">
                  {mode === "bootstrap"
                    ? "Crie o primeiro administrador para liberar o acesso."
                    : "Use seu usuario e senha para abrir a plataforma."}
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {bootstrapRequired ? (
                <Field label="Nome">
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-sky-500/40 focus:bg-white/7"
                    placeholder="Nome exibido"
                  />
                </Field>
              ) : null}
              <Field label="Usuário">
                <input
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-sky-500/40 focus:bg-white/7"
                  placeholder="usuario"
                  autoComplete="username"
                />
              </Field>
              <Field label="Senha">
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition placeholder:text-zinc-500 focus:border-sky-500/40 focus:bg-white/7"
                  placeholder="senha"
                  type="password"
                  autoComplete="current-password"
                />
              </Field>

              {currentError ? <div className="text-sm text-rose-300">{currentError}</div> : null}

              <button
                type="button"
                onClick={submit}
                disabled={loading}
                className="flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                {bootstrapRequired ? "Criar primeiro usuario" : "Entrar"}
              </button>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-400">
              As fotos, férias, feriados, usuários e lançamentos ficam na mesma base do backend atual.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-zinc-100">
        {icon}
      </div>
      <div className="font-medium text-zinc-50">{title}</div>
      <div className="mt-1 leading-6 text-zinc-400">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="form-field text-sm text-zinc-300">
      <span>{label}</span>
      {children}
    </label>
  );
}

function App() {
  const [authLoading, setAuthLoading] = React.useState(true);
  const [authBusy, setAuthBusy] = React.useState(false);
  const [authError, setAuthError] = React.useState("");
  const [auth, setAuth] = React.useState<AuthStatus | null>(null);
  const [dashboard, setDashboard] = React.useState<DashboardData | null>(null);
  const [calendar, setCalendar] = React.useState<CalendarMonth | null>(null);
  const [calendarCursor, setCalendarCursor] = React.useState(() => new Date());
  const [activeTab, setActiveTab] = React.useState<TabKey>("today");
  const [busyLabel, setBusyLabel] = React.useState("");
  const [banner, setBanner] = React.useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [dayModalDate, setDayModalDate] = React.useState("");
  const [studentModalOpen, setStudentModalOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState<Student | null>(null);
  const [userModalOpen, setUserModalOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<User | null>(null);
  const [newHoliday, setNewHoliday] = React.useState<HolidayDraft>({ date: todayKey(), name: "Feriado" });
  const [newVacation, setNewVacation] = React.useState<VacationDraft>({
    studentId: "",
    startDate: todayKey(),
    endDate: todayKey(),
    notes: "",
  });
  const [todayExtra, setTodayExtra] = React.useState({
    studentId: "",
    product: "Pão",
    status: "Sim" as "Sim" | "Não",
    notes: "",
  });
  const [studentDraft, setStudentDraft] = React.useState<StudentDraft>({
    name: "",
    order: "",
    active: true,
    phone: "",
    email: "",
    photo: "",
  });
  const [studentPhotoFile, setStudentPhotoFile] = React.useState<File | null>(null);
  const [studentPhotoPreview, setStudentPhotoPreview] = React.useState("");
  const [userDraft, setUserDraft] = React.useState<UserDraft>({
    username: "",
    name: "",
    role: "viewer",
    password: "",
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
      const status = await get<AuthStatus>("/api/auth/status");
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
      const [agenda, today, history, students, health, holidays, vacations] = await Promise.all([
        get<Agenda>("/api/agenda"),
        get<Responsibility[]>("/api/today"),
        get<HistoryGroup[]>("/api/history"),
        get<Student[]>("/api/students"),
        get<Health>("/api/health"),
        get<Array<{ date: string; name: string }>>("/api/holidays"),
        get<Vacation[]>("/api/vacations"),
      ]);
      const users = isAdmin ? await get<User[]>("/api/users") : [];
      setDashboard({ agenda, today, history, students, health, users, holidays, vacations });
      if (!todayExtra.studentId) {
        const defaultStudent = agenda.activeQueue.find((student) => student.active && !student.vacation) || students.find((student) => student.active) || students[0];
        setTodayExtra((current) => ({ ...current, studentId: defaultStudent?.id || "" }));
      }
      if (!newVacation.studentId) {
        const firstEditable = students.find((student) => student.active) || students[0];
        setNewVacation((current) => ({ ...current, studentId: firstEditable?.id || current.studentId }));
      }
    } catch (error) {
      if (error instanceof Error && /401/.test(error.message)) {
        setAuth(null);
        setBanner({ kind: "error", text: "Sessão expirada. Entre novamente." });
      } else {
        setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao carregar painel" });
      }
    } finally {
      setBusyLabel("");
    }
  }

  async function loadCalendar(cursor: Date) {
    setMonthBusy(true);
    try {
      const month = cursor.getMonth() + 1;
      const year = cursor.getFullYear();
      const payload = await get<CalendarMonth>(`/api/calendar?year=${year}&month=${month}`);
      setCalendar(payload);
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao carregar calendário" });
    } finally {
      setMonthBusy(false);
    }
  }

  async function submitAuth(payload: { username: string; password: string; name?: string }) {
    setAuthBusy(true);
    setAuthError("");
    try {
      const endpoint = auth?.bootstrapRequired ? "/api/bootstrap-admin" : "/api/login";
      const body = auth?.bootstrapRequired
        ? { username: payload.username, password: payload.password, name: payload.name }
        : { username: payload.username, password: payload.password };
      await post(endpoint, body);
      const status = await get<AuthStatus>("/api/auth/status");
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

  async function recordDelivery(date: string, studentId: string, product: string, status: "Sim" | "Não") {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await post("/api/deliveries", { date, studentId, product, status });
      setBanner({ kind: "success", text: `Lançado: ${displayProduct(product)} - ${status}` });
      await refreshAll();
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao lançar item" });
    } finally {
      setActionBusy(false);
    }
  }

  async function saveStudent(draft: StudentDraft, photoFile: File | null) {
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
        photo: draft.photo,
      };
      const saved = await post<Student>("/api/students", payload);
      let finalPhoto = saved.photo || draft.photo;
      if (photoFile) {
        const dataUrl = await fileToDataUrl(photoFile);
        const upload = await post<{ photo: string }>("/api/student-photo", {
          studentId: saved.id,
          filename: photoFile.name,
          dataUrl,
        });
        finalPhoto = upload.photo;
        await post<Student>("/api/students", { ...payload, id: saved.id, photo: finalPhoto });
      }
      setStudentModalOpen(false);
      setEditingStudent(null);
      setStudentPhotoFile(null);
      setStudentPhotoPreview("");
      setBanner({ kind: "success", text: `Colaborador salvo: ${saved.name}` });
      await refreshAll();
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao salvar colaborador" });
    } finally {
      setActionBusy(false);
    }
  }

  async function saveUser(draft: UserDraft) {
    if (!isAdmin) return;
    setActionBusy(true);
    try {
      await post("/api/users", {
        id: draft.id,
        username: draft.username,
        name: draft.name,
        role: draft.role,
        password: draft.password,
      });
      setUserModalOpen(false);
      setEditingUser(null);
      setBanner({ kind: "success", text: `Usuário salvo: ${draft.username}` });
      await refreshAll("Atualizando usuários...");
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao salvar usuário" });
    } finally {
      setActionBusy(false);
    }
  }

  async function removeUser(userId: string) {
    if (!isAdmin) return;
    setActionBusy(true);
    try {
      await del(`/api/users/${userId}`);
      setBanner({ kind: "success", text: "Usuário removido" });
      await refreshAll("Atualizando usuários...");
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao remover usuário" });
    } finally {
      setActionBusy(false);
    }
  }

  async function saveHoliday(draft: HolidayDraft) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await post("/api/holidays", draft);
      setNewHoliday({ date: todayKey(), name: "Feriado" });
      setBanner({ kind: "success", text: "Feriado salvo" });
      await refreshAll("Atualizando feriados...");
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao salvar feriado" });
    } finally {
      setActionBusy(false);
    }
  }

  async function removeHoliday(date: string) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await del(`/api/holidays/${date}`);
      setBanner({ kind: "success", text: "Feriado removido" });
      await refreshAll("Atualizando feriados...");
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao remover feriado" });
    } finally {
      setActionBusy(false);
    }
  }

  async function saveVacation(draft: VacationDraft) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await post("/api/vacations", draft);
      setNewVacation((current) => ({ ...current, notes: "" }));
      setBanner({ kind: "success", text: "Férias salvas" });
      await refreshAll("Atualizando férias...");
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao salvar férias" });
    } finally {
      setActionBusy(false);
    }
  }

  async function removeVacation(id: string) {
    if (!canEdit) return;
    setActionBusy(true);
    try {
      await del(`/api/vacations/${id}`);
      setBanner({ kind: "success", text: "Férias removidas" });
      await refreshAll("Atualizando férias...");
    } catch (error) {
      setBanner({ kind: "error", text: error instanceof Error ? error.message : "Falha ao remover férias" });
    } finally {
      setActionBusy(false);
    }
  }

  function openStudentEditor(student?: Student | null) {
    setEditingStudent(student || null);
    setStudentDraft({
      id: student?.id,
      name: student?.name || "",
      order: String(student?.order ?? 0),
      active: student?.active ?? true,
      phone: formatPhone(student?.phoneRaw || student?.phone || ""),
      email: student?.email || "",
      photo: student?.photo || "",
    });
    setStudentPhotoFile(null);
    setStudentPhotoPreview(student?.photo || "");
    setStudentModalOpen(true);
  }

  function openUserEditor(user?: User | null) {
    setEditingUser(user || null);
    setUserDraft({
      id: user?.id,
      username: user?.username || "",
      name: user?.name || "",
      role: user?.role || "viewer",
      password: "",
    });
    setUserModalOpen(true);
  }

  function openDay(date: string) {
    setDayModalDate(date);
  }

  const visibleTabs = React.useMemo(() => NAV_ITEMS.filter((item) => item.key !== "users" || isAdmin), [isAdmin]);

  if (authLoading) {
    return <LoadingLayer label="Carregando autenticação..." />;
  }

  if (!auth?.authenticated) {
    return <LoginScreen bootstrapRequired={auth?.bootstrapRequired ?? false} loading={authBusy} error={authError} onSubmit={submitAuth} />;
  }

  const core = dashboard?.agenda;
  const calendarDay = calendar?.days.find((day) => day.date === dayModalDate) || null;
  const currentHoliday = dashboard?.holidays.find((holiday) => holiday.date === selectedDate);
  const todayItems = dashboard?.today || [];
  const queue = sortQueue(dashboard?.students || [], dashboard?.vacations || [], todayKey());
  const upcoming = core?.upcoming || [];
  const products = core?.products?.length ? core.products : EXTRA_PRODUCT_SUGGESTIONS;
  const activeStudents = queue.filter((student) => student.active);
  const inactiveStudents = queue.filter((student) => !student.active);
  const todaySummary = {
    total: todayItems.length,
    pending: todayItems.filter((item) => !item.record).length,
    done: todayItems.filter((item) => item.record?.status === "Sim").length,
  };

  return (
    <div className="min-h-screen bg-[#111111] text-zinc-100">
      <header className="border-b border-white/10 bg-[#111111]/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <img src="/pao.png" alt="Pão" className="h-8 w-8 object-contain" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-100">A boa do pão</p>
              <p className="text-sm text-zinc-400">
                {auth.user?.name}  -  {auth.user?.role === "admin" ? "Administrador" : auth.user?.role === "editor" ? "Pode alterar" : "Somente visualizar"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void refreshAll()}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
            >
              <RefreshCw className="h-4 w-4" />
              Atualizar painel
            </button>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="app-layout">
        <aside className="app-sidebar">
          <div className="mb-4 text-xs uppercase tracking-[0.28em] text-zinc-500">Navegação</div>
          <nav className="side-nav">
            {visibleTabs.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={classNames(
                  "side-nav-item",
                  activeTab === item.key ? "side-nav-item-active" : "",
                )}
              >
                <span className="side-nav-icon">
                  {item.icon}
                </span>
                <span className="side-nav-label">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs uppercase tracking-[0.24em] text-zinc-500">Resumo</div>
            <div className="metric-list">
              <Metric label="Hoje" value={formatDateBR(todayKey())} />
              <Metric label="Próximo dia" value={formatDateBR(core?.nextDate || "") || "-"} />
              <Metric label="Colaboradores" value={String(dashboard?.students.length || 0)} />
              <Metric label="Feriados" value={String(dashboard?.holidays.length || 0)} />
            </div>
          </div>
        </aside>

        <section className="content-stack">
          {activeTab === "today" ? (
            <div className="today-stats">
              <StatCard
                title="Próximo dia útil"
                value={formatDateBR(core?.nextDate || "") || "-"}
                detail={core?.upcoming?.[0] ? `${displayProduct(core.upcoming[0].product)}  -  ${core.upcoming[0].student?.name || "sem colaborador"}` : "Sem previsão"}
                icon={<ArrowRight className="h-5 w-5" />}
              />
              <StatCard
                title="A boa de hoje"
                value={formatDateBR(todayKey())}
                detail={todaySummary.total ? `${todaySummary.done} concluídos  -  ${todaySummary.pending} pendentes` : "Sem lançamentos"}
                icon={<CalendarDays className="h-5 w-5" />}
              />
            </div>
          ) : null}

          <div className="content-stack">
            {activeTab === "today" && (
              <TodayPanel
                items={todayItems}
                dateKey={todayKey()}
                canEdit={canEdit}
                students={dashboard?.students || []}
                products={products}
                onLaunch={(studentId, product, status) => void recordDelivery(todayKey(), studentId, product, status)}
                onOpenDay={(date) => openDay(date)}
                todayExtra={todayExtra}
                setTodayExtra={setTodayExtra}
                onAddExtra={(payload) => void recordDelivery(todayKey(), payload.studentId, payload.product, payload.status)}
              />
            )}

            {activeTab === "history" && <HistoryPanel history={dashboard?.history || []} onOpenDay={openDay} />}

            {activeTab === "calendar" && (
              <CalendarPanel
                calendar={calendar}
                monthBusy={monthBusy}
                onPrevious={() => setCalendarCursor((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
                onNext={() => setCalendarCursor((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
                onOpenDay={openDay}
              />
            )}

            {activeTab === "queue" && (
              <QueuePanel
                students={queue}
                canEdit={canEdit}
                onAdd={() => openStudentEditor(null)}
                onEdit={(student) => openStudentEditor(student)}
                vacations={dashboard?.vacations || []}
              />
            )}

            {activeTab === "holidays" && (
              <HolidaysPanel
                items={dashboard?.holidays || []}
                canEdit={canEdit}
                draft={newHoliday}
                setDraft={setNewHoliday}
                onSave={() => void saveHoliday(newHoliday)}
                onRemove={(date) => void removeHoliday(date)}
              />
            )}

            {activeTab === "vacations" && (
              <VacationsPanel
                items={dashboard?.vacations || []}
                students={dashboard?.students || []}
                canEdit={canEdit}
                draft={newVacation}
                setDraft={setNewVacation}
                onSave={() => void saveVacation(newVacation)}
                onRemove={(id) => void removeVacation(id)}
              />
            )}

            {activeTab === "users" && isAdmin && (
              <UsersPanel
                items={dashboard?.users || []}
                canEdit={isAdmin}
                onNew={() => openUserEditor(null)}
                onEdit={(user) => openUserEditor(user)}
                onRemove={(id) => void removeUser(id)}
              />
            )}
          </div>
        </section>

        {activeTab === "today" ? (
          <aside className="today-aside">
            <Panel title="Próximos dias" icon={<Clock3 className="h-4 w-4" />}>
              <div className="card-list">
                {upcoming.slice(0, 10).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openDay(item.date)}
                    className="upcoming-card"
                  >
                    <Avatar student={item.student || undefined} size="md" />
                    <div className="upcoming-card-body">
                      <div className="upcoming-card-head">
                        <div className="upcoming-card-name">{item.student?.name || "Sem colaborador"}</div>
                        <div className="upcoming-card-product">
                          {displayProduct(item.product)}
                        </div>
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        {formatDateBR(item.date)}  -  {item.weekday}
                      </div>
                      <div className="mt-1 truncate text-xs text-zinc-500">
                        {formatPhone(item.student?.phone || item.student?.phoneRaw || "") || "Sem telefone"}
                      </div>
                    </div>
                  </button>
                ))}
                {!upcoming.length ? <EmptyHint text="Sem próximos dias planejados." /> : null}
              </div>
            </Panel>

            <Panel
              title="Fila ativa"
              icon={<Users className="h-4 w-4" />}
              action={
                <button
                  type="button"
                  onClick={() => openStudentEditor(null)}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Novo
                </button>
              }
            >
              <div className="card-list">
                {activeStudents.map((student, index) => {
                  const vacation = studentVacationPeriod(student.id, dashboard?.vacations || [], todayKey());
                  return (
                    <button
                      key={student.id}
                      type="button"
                      onClick={() => openStudentEditor(student)}
                      className={classNames(
                        "queue-card",
                        student.active
                          ? "queue-card-active"
                          : "queue-card-muted",
                        vacation ? "ring-1 ring-amber-500/20" : "",
                      )}
                    >
                      <div className="queue-card-index">{index + 1}</div>
                      <Avatar student={student} size="sm" />
                      <div className="queue-card-body">
                        <div className="queue-card-name">{student.name}</div>
                        <div className="mt-1 flex flex-wrap gap-2 text-[11px]">
                          <span className="rounded-full border border-white/10 bg-black/25 px-2 py-0.5 text-zinc-300">
                            {student.active ? (student.order > 0 ? `Ordem ${student.order}` : "Sem ordem") : "Inativo"}
                          </span>
                          {vacation ? <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-amber-200">Férias</span> : null}
                        </div>
                        {vacation ? <div className="queue-vacation-note">{vacationPeriodLabel(vacation)}</div> : null}
                      </div>
                    </button>
                  );
                })}
                {inactiveStudents.length ? (
                  <div className="mt-2 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <div className="border-b border-white/10 px-3 py-3 text-xs uppercase tracking-[0.24em] text-zinc-500">Inativos</div>
                    <div className="grid gap-2 p-3">
                      {inactiveStudents.map((student) => (
                        <button
                          key={student.id}
                          type="button"
                          onClick={() => openStudentEditor(student)}
                          className="flex items-center gap-3 rounded-xl border border-dashed border-white/10 bg-black/20 p-3 text-left opacity-75 transition hover:border-white/20 hover:bg-white/5"
                        >
                          <Avatar student={student} size="sm" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-semibold text-zinc-50">{student.name}</div>
                            <div className="mt-1 text-xs text-zinc-400">Inativo</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </Panel>
          </aside>
        ) : null}
      </main>

      {banner ? (
        <div className="fixed bottom-4 left-1/2 z-[210] -translate-x-1/2">
          <div
            className={classNames(
              "max-w-[calc(100vw-2rem)] rounded-full border px-4 py-3 text-sm shadow-soft",
              banner.kind === "success"
                ? "border-emerald-500/20 bg-emerald-500/15 text-emerald-100"
                : "border-rose-500/20 bg-rose-500/15 text-rose-100",
            )}
          >
            {banner.text}
          </div>
        </div>
      ) : null}

      {busyLabel ? <LoadingLayer label={busyLabel} /> : null}
      {authBusy ? <LoadingLayer label="Processando..." /> : null}
      {actionBusy ? <LoadingLayer label="Salvando alterações..." /> : null}

      <Dialog
        open={Boolean(dayModalDate)}
        wide
        title={selectedDate ? `${formatDateBR(selectedDate)}  -  ${weekdayLabel(selectedDate)}` : "Dia"}
        subtitle={calendarDay?.holiday || currentHoliday?.name || ""}
        onClose={() => setDayModalDate("")}
      >
        <div className="day-modal-layout">
          <div className="day-modal-main">
            <DayBoard
              dateKey={selectedDate}
              items={calendarDay?.responsibilities || []}
              canEdit={canEdit}
              onLaunch={recordDelivery}
            />
          </div>
          <div className="day-modal-side">
            <FormCard title="Adicionar item extra" icon={<Plus className="h-4 w-4" />}>
              <ExtraLaunchForm
                dateKey={selectedDate}
                products={products}
                students={dashboard?.students || []}
                canEdit={canEdit}
                value={todayExtra}
                setValue={setTodayExtra}
                onSubmit={(payload) => recordDelivery(selectedDate, payload.studentId, payload.product, payload.status)}
              />
            </FormCard>

            <FormCard title="Resumo do dia" icon={<Bell className="h-4 w-4" />}>
              <div className="day-modal-summary">
                <div className="day-modal-summary-row">
                  <span>Feriado</span>
                  <span className={classNames("rounded-full border px-3 py-1 text-xs", currentHoliday ? "border-amber-500/20 bg-amber-500/10 text-amber-200" : "border-white/10 bg-black/20 text-zinc-400")}>
                    {currentHoliday?.name || "Não"}
                  </span>
                </div>
                <div className="day-modal-summary-row">
                  <span>Itens</span>
                  <span className="text-zinc-100">{calendarDay?.responsibilities.length || 0}</span>
                </div>
              </div>
            </FormCard>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={studentModalOpen}
        title={editingStudent ? "Editar colaborador" : "Novo colaborador"}
        subtitle="Use este cadastro para ajustar ordem, foto, telefone e status na fila."
        onClose={() => {
          setStudentModalOpen(false);
          setEditingStudent(null);
          setStudentPhotoFile(null);
          setStudentPhotoPreview("");
        }}
      >
        <StudentEditor
          draft={studentDraft}
          setDraft={setStudentDraft}
          preview={studentPhotoPreview}
          setPreview={setStudentPhotoPreview}
          setPhotoFile={setStudentPhotoFile}
          onSave={() => void saveStudent(studentDraft, studentPhotoFile)}
          canEdit={canEdit}
          editingStudent={editingStudent}
        />
      </Dialog>

      <Dialog
        open={userModalOpen}
        title={editingUser ? "Editar usuário" : "Novo usuário"}
        subtitle="Controle quem pode visualizar, editar ou administrar."
        onClose={() => {
          setUserModalOpen(false);
          setEditingUser(null);
        }}
      >
        <UserEditor
          draft={userDraft}
          setDraft={setUserDraft}
          canEdit={isAdmin}
          onSave={() => void saveUser(userDraft)}
        />
      </Dialog>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
      <div className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">{label}</div>
      <div className="mt-1 text-sm font-medium text-zinc-50">{value}</div>
    </div>
  );
}

function StatCard({
  title,
  value,
  detail,
  icon,
}: {
  title: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft">
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4 sm:gap-5">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-100 sm:h-16 sm:w-16">
              {icon}
            </div>
            <div className="min-w-0">
              <div className="text-sm text-zinc-400">{title}</div>
              <div className="mt-2 text-xl font-semibold leading-tight text-zinc-50 sm:text-2xl">{value}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-400 sm:px-5 sm:py-4">{detail}</div>
    </div>
  );
}

function Panel({
  title,
  icon,
  action,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:gap-4 sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          {icon ? (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300">
              {icon}
            </span>
          ) : null}
          <div className="truncate text-lg font-semibold text-zinc-50 sm:text-xl">{title}</div>
        </div>
        {action}
      </div>
      <div className="border-t border-white/10 p-4 sm:p-5">{children}</div>
    </div>
  );
}

function FormCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-black/20">
      <div className="flex items-center gap-3 p-4">
        {icon ? <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400">{icon}</span> : null}
        <div className="text-lg font-semibold text-zinc-50">{title}</div>
      </div>
      <div className="border-t border-white/10 p-4">
        {children}
      </div>
    </div>
  );
}

function EmptyHint({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 px-4 py-6 text-center text-sm text-zinc-400">
      {text}
    </div>
  );
}

function Avatar({ student, size = "sm" }: { student?: Student; size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? "h-14 w-14" : size === "md" ? "h-11 w-11" : "h-9 w-9";
  const text = size === "lg" ? "text-sm" : "text-xs";
  const src = student?.photo || "";
  if (src) {
    return <img src={`/${src.replace(/^\/+/, "")}`} alt={student?.name || "Colaborador"} className={classNames(dim, "shrink-0 rounded-full border border-sky-500/35 object-cover")} />;
  }
  return (
    <div className={classNames(dim, "shrink-0 rounded-full border border-white/10 bg-white/8 grid place-items-center font-semibold text-zinc-100")}>
      <span className={text}>{initials(student?.name)}</span>
    </div>
  );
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
  onAddExtra,
}: {
  items: Responsibility[];
  dateKey: string;
  canEdit: boolean;
  students: Student[];
  products: string[];
  onLaunch: (studentId: string, product: string, status: "Sim" | "Não") => void;
  onOpenDay: (date: string) => void;
  todayExtra: { studentId: string; product: string; status: "Sim" | "Não"; notes: string };
  setTodayExtra: React.Dispatch<React.SetStateAction<{ studentId: string; product: string; status: "Sim" | "Não"; notes: string }>>;
  onAddExtra: (payload: { studentId: string; product: string; status: "Sim" | "Não"; notes: string }) => void;
}) {
  const primary = items.find((item) => item.student) || items[0] || null;
  const primaryStudent = primary?.student || null;
  const primaryPhoto = primaryStudent?.photo || "";

  return (
    <div className="today-panel-layout">
      <div className="card-stack">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft">
          <div className="p-4 sm:p-5">
            <div className="text-sm text-zinc-400">Dia</div>
            <div className="mt-3 text-xl font-semibold text-zinc-50 sm:text-2xl">{formatDateBR(dateKey)}</div>

            <div className="mt-7 text-sm text-zinc-400">Colaborador</div>
            <div className="mt-3 flex items-center gap-3">
              <Avatar student={primaryStudent || undefined} size="sm" />
              <div className="min-w-0 truncate text-xl font-semibold text-zinc-50 sm:text-2xl">
                {primaryStudent?.name || "Sem colaborador"}
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft">
          <div className="border-b border-white/10 p-4 text-sm text-zinc-400 sm:p-5">Foto</div>
          <div className="p-4 sm:p-5">
            {primaryPhoto ? (
              <img
                src={`/${primaryPhoto.replace(/^\/+/, "")}`}
                alt={primaryStudent?.name || "Colaborador"}
                className="max-h-[360px] w-full rounded-lg object-cover sm:max-w-sm"
              />
            ) : (
              <EmptyHint text="Sem foto cadastrada para o colaborador de hoje." />
            )}
          </div>
        </div>
      </div>

      <div className="card-stack">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171717] shadow-soft">
          <div className="flex items-center gap-3 p-4 sm:p-5">
            <div className="text-xl font-semibold text-zinc-50 sm:text-2xl">A boa</div>
            <span className="rounded-lg bg-zinc-400 px-2 py-0.5 text-sm font-semibold text-[#171717]">{items.length}</span>
          </div>

          {items.length ? (
            <div className="max-w-full overflow-x-auto border-y border-white/10">
              <table className="w-full table-fixed text-left">
                <thead className="bg-white/[0.03] text-xs text-zinc-100 sm:text-sm">
                  <tr>
                    <th className="border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4">Data</th>
                    <th className="border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4">Produto</th>
                    <th className="border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4">Fez?</th>
                    <th className="border-r border-white/10 px-2 py-3 font-semibold sm:px-4 sm:py-4">Colaborador</th>
                    <th className="px-2 py-3 font-semibold sm:px-4 sm:py-4">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.key} className="border-t border-white/10 text-xs sm:text-sm">
                      <td className="break-words px-2 py-3 font-semibold text-zinc-50 sm:px-4 sm:py-4">{formatDateBR(item.date)}</td>
                      <td className="break-words px-2 py-3 sm:px-4 sm:py-4">
                        <span className={classNames("inline-flex max-w-full rounded-full border px-2 py-1 text-[11px] font-medium sm:px-2.5 sm:text-[12px]", productTone(item.product))}>
                          {displayProduct(item.product)}
                        </span>
                      </td>
                      <td className="break-words px-2 py-3 sm:px-4 sm:py-4">
                        <span className={classNames("font-semibold", item.record?.status === "Sim" ? "text-emerald-400" : item.record?.status === "Não" ? "text-rose-300" : "text-zinc-400")}>
                          {item.record?.status || "Pendente"}
                        </span>
                      </td>
                      <td className="break-words px-2 py-3 sm:px-4 sm:py-4">
                        <div className="flex min-w-0 flex-col gap-2 font-semibold text-zinc-50 sm:flex-row sm:items-center">
                          <Avatar student={item.student || undefined} size="sm" />
                          <span className="min-w-0 break-words">{item.student?.name || "Sem colaborador"}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3 sm:px-4 sm:py-4">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          {canEdit ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onLaunch(item.student?.id || "", item.product, "Sim")}
                                className="inline-flex h-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 text-xs text-emerald-100 transition hover:bg-emerald-500/20 sm:h-9 sm:px-3"
                                disabled={!item.student}
                              >
                                Sim
                              </button>
                              <button
                                type="button"
                                onClick={() => onLaunch(item.student?.id || "", item.product, "Não")}
                                className="inline-flex h-8 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 px-2 text-xs text-rose-100 transition hover:bg-rose-500/20 sm:h-9 sm:px-3"
                                disabled={!item.student}
                              >
                                Não
                              </button>
                            </>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="border-y border-white/10 p-5">
              <EmptyHint text="Nenhum lançamento para hoje." />
            </div>
          )}

          <div className="flex justify-end gap-6 p-4 text-sm font-semibold text-sky-400 sm:p-5">
            <button type="button" onClick={() => onOpenDay(dateKey)} className="transition hover:text-sky-300">
              Expandir
            </button>
          </div>
        </div>

        <Panel title="Lançar extra" icon={<Plus className="h-4 w-4" />}>
          <ExtraLaunchForm
            dateKey={dateKey}
            products={products}
            students={students}
            canEdit={canEdit}
            value={todayExtra}
            setValue={setTodayExtra}
            onSubmit={onAddExtra}
            compact
          />
          <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-zinc-400">
            Use esta área para registrar quando outra pessoa trouxe o pão ou quando apareceu um produto fora da escala.
          </div>
        </Panel>
      </div>
    </div>
  );
}

function ExtraLaunchForm({
  dateKey,
  products,
  students,
  canEdit,
  value,
  setValue,
  onSubmit,
  compact = false,
}: {
  dateKey: string;
  products: string[];
  students: Student[];
  canEdit: boolean;
  value: { studentId: string; product: string; status: "Sim" | "Não"; notes: string };
  setValue: React.Dispatch<React.SetStateAction<{ studentId: string; product: string; status: "Sim" | "Não"; notes: string }>>;
  onSubmit: (payload: { studentId: string; product: string; status: "Sim" | "Não"; notes: string }) => void;
  compact?: boolean;
}) {
  return (
    <div className="form-stack">
      <Field label="Colaborador">
        <select
          value={value.studentId}
          onChange={(event) => setValue((current) => ({ ...current, studentId: event.target.value }))}
          disabled={!canEdit}
          className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
        >
          <option value="">Selecione</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Produto">
        <input
          value={value.product}
          onChange={(event) => setValue((current) => ({ ...current, product: event.target.value }))}
          list="product-suggestions"
          disabled={!canEdit}
          className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
          placeholder="Pão"
        />
      </Field>

      <Field label="Status">
        <div className="grid grid-cols-2 gap-2">
          {(["Sim", "Não"] as const).map((status) => (
            <button
              key={status}
              type="button"
              disabled={!canEdit}
              onClick={() => setValue((current) => ({ ...current, status }))}
              className={classNames(
                "inline-flex h-11 items-center justify-center rounded-xl border text-sm transition",
                value.status === status
                  ? status === "Sim"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-100"
                  : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/8",
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </Field>

      {!compact ? (
        <Field label="Observação">
          <textarea
            value={value.notes}
            onChange={(event) => setValue((current) => ({ ...current, notes: event.target.value }))}
            disabled={!canEdit}
            rows={3}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-sky-500/40"
            placeholder="Opcional"
          />
        </Field>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={!canEdit}
          onClick={() => onSubmit(value)}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Save className="h-4 w-4" />
          Lançar
        </button>
        <div className="text-xs text-zinc-500">{formatDateBR(dateKey)}  -  {weekdayLabel(dateKey)}</div>
      </div>

      <datalist id="product-suggestions">
        {products.map((product) => (
          <option key={product} value={displayProduct(product)} />
        ))}
      </datalist>
    </div>
  );
}

function DayBoard({
  dateKey,
  items,
  canEdit,
  onLaunch,
}: {
  dateKey: string;
  items: Responsibility[];
  canEdit: boolean;
  onLaunch: (date: string, studentId: string, product: string, status: "Sim" | "Não") => void;
}) {
  return (
    <Panel title="Responsabilidades do dia" icon={<CalendarDays className="h-4 w-4" />}>
      <div className="item-list">
        {items.length ? (
          items.map((item) => (
            <div key={item.key} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="responsibility-card-inner">
                <div className="min-w-0 flex items-center gap-3">
                  <Avatar student={item.student || undefined} size="md" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={classNames("rounded-full border px-2.5 py-1 text-[11px]", productTone(item.product))}>
                        {displayProduct(item.product)}
                      </span>
                      <span className={classNames("rounded-full border px-2.5 py-1 text-[11px]", badgeTone(item.record?.status || "Pendente"))}>
                        {item.record?.status || "Pendente"}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-400">
                        {item.type}
                      </span>
                    </div>
                    <div className="mt-2 truncate text-lg font-semibold text-zinc-50">{item.student?.name || "Sem colaborador"}</div>
                    <div className="mt-1 text-sm text-zinc-400">{item.message || "Sem observações"}</div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {canEdit ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onLaunch(dateKey, item.student?.id || "", item.product, "Sim")}
                        disabled={!item.student}
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 text-sm text-emerald-100 transition hover:bg-emerald-500/20"
                      >
                        <CircleCheckBig className="h-4 w-4" />
                        Sim
                      </button>
                      <button
                        type="button"
                        onClick={() => onLaunch(dateKey, item.student?.id || "", item.product, "Não")}
                        disabled={!item.student}
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 text-sm text-rose-100 transition hover:bg-rose-500/20"
                      >
                        <Circle className="h-4 w-4" />
                        Não
                      </button>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          ))
        ) : (
          <EmptyHint text="Nenhuma responsabilidade encontrada para esta data." />
        )}
      </div>
    </Panel>
  );
}

function CalendarPanel({
  calendar,
  monthBusy,
  onPrevious,
  onNext,
  onOpenDay,
}: {
  calendar: CalendarMonth | null;
  monthBusy: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onOpenDay: (date: string) => void;
}) {
  const days = calendar?.days || [];
  const leadingBlanks = days.length ? new Date(`${days[0].date}T00:00:00`).getDay() : 0;
  const weekHeaders = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <div className="text-sm text-zinc-400">Calendário</div>
          <div className="text-2xl font-semibold text-zinc-50">{calendar ? formatMonthLabel(new Date(calendar.year, calendar.month - 1, 1)) : "Calendário"}</div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevious}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
            Mês anterior
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
          >
            Próximo mês
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="calendar-stack">
        <div className="calendar-weekdays">
          {weekHeaders.map((day) => (
            <div key={day} className="py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="calendar-days">
          {Array.from({ length: leadingBlanks }).map((_, index) => (
            <div key={`blank-${index}`} className="min-h-[124px] rounded-2xl border border-dashed border-white/5 bg-white/2" />
          ))}
          {days.map((day) => (
            <button
              type="button"
              key={day.date}
              onClick={() => onOpenDay(day.date)}
              className={classNames(
                "min-h-[124px] rounded-2xl border p-3 text-left transition",
                day.holiday
                  ? "border-amber-500/30 bg-amber-500/10"
                  : "border-white/10 bg-white/5 hover:bg-white/8",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-lg font-semibold text-zinc-50">{day.day}</div>
                  <div className="text-xs text-zinc-400">{day.weekday}</div>
                </div>
                {day.holiday ? <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-200">Feriado</span> : null}
              </div>
              <div className="calendar-chip-list">
                {day.responsibilities.slice(0, 3).map((item) => (
                  <div key={item.key} className="rounded-xl border border-white/10 bg-black/20 px-2.5 py-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={classNames("rounded-full border px-2 py-0.5", productTone(item.product))}>{displayProduct(item.product)}</span>
                      <span className={classNames("rounded-full border px-2 py-0.5", badgeTone(item.record?.status || "Pendente"))}>{item.record?.status || "Pendente"}</span>
                    </div>
                    <div className="mt-2 truncate text-zinc-100">{item.student?.name || "Sem colaborador"}</div>
                  </div>
                ))}
                {day.responsibilities.length > 3 ? <div className="text-xs text-zinc-500">+{day.responsibilities.length - 3} itens</div> : null}
                {!day.responsibilities.length ? <div className="text-xs text-zinc-500">Sem itens</div> : null}
              </div>
            </button>
          ))}
        </div>
      </div>

      {monthBusy ? (
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-zinc-400">Atualizando calendário...</div>
      ) : null}
    </div>
  );
}

function HistoryPanel({
  history,
  onOpenDay,
}: {
  history: HistoryGroup[];
  onOpenDay: (date: string) => void;
}) {
  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <div className="text-sm text-zinc-400">Histórico</div>
          <div className="text-2xl font-semibold text-zinc-50">Registros lançados</div>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-400">{history.length} datas</div>
      </div>
      <div className="item-list">
        {history.map((group) => (
          <button
            type="button"
            key={group.date}
            onClick={() => onOpenDay(group.date)}
            className="history-group-card"
          >
            <div className="history-group-header">
              <div>
                <div className="text-base font-semibold text-zinc-50">{formatDateBR(group.date)}</div>
                <div className="text-sm text-zinc-400">{weekdayLabel(group.date)}</div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">{group.count} registros</div>
            </div>
            <div className="history-items">
              {group.items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="flex items-center gap-2">
                    <span className={classNames("rounded-full border px-2 py-0.5 text-[11px]", productTone(item.product))}>{displayProduct(item.product)}</span>
                    <span className={classNames("rounded-full border px-2 py-0.5 text-[11px]", badgeTone(item.status))}>{item.status}</span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-zinc-50">{item.student?.name || "Sem colaborador"}</div>
                  <div className="mt-1 text-xs text-zinc-400">{item.notes || "Sem observação"}</div>
                </div>
              ))}
            </div>
          </button>
        ))}
        {!history.length ? <EmptyHint text="Sem histórico ainda." /> : null}
      </div>
    </div>
  );
}

function QueuePanel({
  students,
  canEdit,
  onAdd,
  onEdit,
  vacations,
}: {
  students: Student[];
  canEdit: boolean;
  onAdd: () => void;
  onEdit: (student: Student) => void;
  vacations: Vacation[];
}) {
  const active = students.filter((student) => student.active);
  const inactive = students.filter((student) => !student.active);
  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <div className="text-sm text-zinc-400">Fila</div>
          <div className="text-2xl font-semibold text-zinc-50">Colaboradores e ajustes</div>
        </div>
        {canEdit ? (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10"
          >
            <Plus className="h-4 w-4" />
            Novo colaborador
          </button>
        ) : null}
      </div>

      <div className="item-list">
        {active.map((student, index) => {
          const vacation = studentVacationPeriod(student.id, vacations, todayKey());
          return (
            <button
              type="button"
              key={student.id}
              onClick={() => onEdit(student)}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/8"
            >
              <div className="w-8 text-center text-sm font-semibold text-zinc-300">{index + 1}</div>
              <Avatar student={student} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="truncate text-sm font-semibold text-zinc-50">{student.name}</div>
                  {vacation ? <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-200">Férias</span> : null}
                </div>
                <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-zinc-400">
                  <span className="rounded-full border border-white/10 bg-black/20 px-2 py-0.5">{student.order > 0 ? `Ordem ${student.order}` : "Sem ordem"}</span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-2 py-0.5">{formatPhone(student.phoneRaw || student.phone || "") || "Sem telefone"}</span>
                  <span className={classNames("rounded-full border px-2 py-0.5", student.active ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200" : "border-rose-500/20 bg-rose-500/10 text-rose-200")}>
                    {student.active ? "Ativo" : "Inativo"}
                  </span>
                </div>
                {vacation ? <div className="queue-vacation-note">{vacationPeriodLabel(vacation)}</div> : null}
              </div>
            </button>
          );
        })}
      </div>

      {inactive.length ? (
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="mb-3 text-xs uppercase tracking-[0.24em] text-zinc-500">Inativos</div>
          <div className="item-list">
            {inactive.map((student) => (
              <button
                type="button"
                key={student.id}
                onClick={() => onEdit(student)}
                className="flex items-center gap-3 rounded-xl border border-dashed border-white/10 bg-white/5 p-3 text-left opacity-80 transition hover:bg-white/8"
              >
                <Avatar student={student} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-zinc-50">{student.name}</div>
                  <div className="text-xs text-zinc-400">Inativo</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function HolidaysPanel({
  items,
  canEdit,
  draft,
  setDraft,
  onSave,
  onRemove,
}: {
  items: Array<{ date: string; name: string }>;
  canEdit: boolean;
  draft: HolidayDraft;
  setDraft: React.Dispatch<React.SetStateAction<HolidayDraft>>;
  onSave: () => void;
  onRemove: (date: string) => void;
}) {
  return (
    <div className="responsive-split">
      <Panel title="Feriados" icon={<CalendarRange className="h-4 w-4" />}>
        <div className="item-list">
          {items.map((item) => (
            <div key={item.date} className="record-row">
              <div>
                <div className="text-sm font-semibold text-zinc-50">{formatDateBR(item.date)}</div>
                <div className="text-sm text-zinc-400">{item.name}</div>
              </div>
              {canEdit ? (
                <button type="button" onClick={() => onRemove(item.date)} className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10">
                  <Trash2 className="h-3.5 w-3.5" />
                  Remover
                </button>
              ) : null}
            </div>
          ))}
          {!items.length ? <EmptyHint text="Nenhum feriado cadastrado." /> : null}
        </div>
      </Panel>

      <Panel title="Novo feriado" icon={<Plus className="h-4 w-4" />}>
        <div className="form-stack">
          <Field label="Data">
            <input
              type="date"
              value={draft.date}
              onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))}
              disabled={!canEdit}
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
            />
          </Field>
          <Field label="Nome">
            <input
              value={draft.name}
              onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
              disabled={!canEdit}
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
              placeholder="Dia do Trabalhador"
            />
          </Field>
          <button
            type="button"
            disabled={!canEdit}
            onClick={onSave}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            Salvar feriado
          </button>
        </div>
      </Panel>
    </div>
  );
}

function VacationsPanel({
  items,
  students,
  canEdit,
  draft,
  setDraft,
  onSave,
  onRemove,
}: {
  items: Vacation[];
  students: Student[];
  canEdit: boolean;
  draft: VacationDraft;
  setDraft: React.Dispatch<React.SetStateAction<VacationDraft>>;
  onSave: () => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="responsive-split">
      <Panel title="Períodos de férias" icon={<MoonStar className="h-4 w-4" />}>
        <div className="item-list">
          {items.map((item) => (
            <div key={item.id} className="record-row record-row-start">
              <div>
                <div className="text-sm font-semibold text-zinc-50">{item.student?.name || item.studentId}</div>
                <div className="mt-1 text-sm text-zinc-400">
                  {formatDateBR(item.startDate)} até {formatDateBR(item.endDate)}
                </div>
                {item.notes ? <div className="mt-1 text-sm text-zinc-500">{item.notes}</div> : null}
              </div>
              {canEdit ? (
                <button type="button" onClick={() => onRemove(item.id)} className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10">
                  <Trash2 className="h-3.5 w-3.5" />
                  Remover
                </button>
              ) : null}
            </div>
          ))}
          {!items.length ? <EmptyHint text="Nenhuma férias cadastrada." /> : null}
        </div>
      </Panel>

      <Panel title="Nova férias" icon={<Plus className="h-4 w-4" />}>
        <div className="form-stack">
          <Field label="Colaborador">
            <select
              value={draft.studentId}
              onChange={(event) => setDraft((current) => ({ ...current, studentId: event.target.value }))}
              disabled={!canEdit}
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
            >
              <option value="">Selecione</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </Field>
          <div className="date-range-grid">
            <Field label="Início">
              <input
                type="date"
                value={draft.startDate}
                onChange={(event) => setDraft((current) => ({ ...current, startDate: event.target.value }))}
                disabled={!canEdit}
                className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
              />
            </Field>
            <Field label="Fim">
              <input
                type="date"
                value={draft.endDate}
                onChange={(event) => setDraft((current) => ({ ...current, endDate: event.target.value }))}
                disabled={!canEdit}
                className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
              />
            </Field>
          </div>
          <Field label="Observação">
            <textarea
              value={draft.notes}
              onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))}
              disabled={!canEdit}
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-sky-500/40"
              placeholder="Opcional"
            />
          </Field>
          <button
            type="button"
            disabled={!canEdit}
            onClick={onSave}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Save className="h-4 w-4" />
            Salvar férias
          </button>
        </div>
      </Panel>
    </div>
  );
}

function UsersPanel({
  items,
  canEdit,
  onNew,
  onEdit,
  onRemove,
}: {
  items: User[];
  canEdit: boolean;
  onNew: () => void;
  onEdit: (user: User) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <div className="text-sm text-zinc-400">Usuários</div>
          <div className="text-2xl font-semibold text-zinc-50">Quem pode ver e alterar</div>
        </div>
        {canEdit ? (
          <button type="button" onClick={onNew} className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10">
            <Plus className="h-4 w-4" />
            Novo usuário
          </button>
        ) : null}
      </div>
      <div className="item-list">
        {items.map((user) => (
          <div key={user.id} className="record-row">
            <div>
              <div className="text-sm font-semibold text-zinc-50">{user.name}</div>
              <div className="mt-1 text-sm text-zinc-400">{user.username}</div>
            </div>
            <div className="record-actions">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
                {user.role === "admin" ? "Administrador" : user.role === "editor" ? "Pode alterar" : "Somente visualizar"}
              </span>
              {canEdit ? (
                <>
                  <button type="button" onClick={() => onEdit(user)} className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 text-xs transition hover:bg-white/10">
                    <PencilLine className="h-3.5 w-3.5" />
                    Editar
                  </button>
                  <button type="button" onClick={() => onRemove(user.id)} className="inline-flex h-9 items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3 text-xs text-rose-100 transition hover:bg-rose-500/20">
                    <Trash2 className="h-3.5 w-3.5" />
                    Remover
                  </button>
                </>
              ) : null}
            </div>
          </div>
        ))}
        {!items.length ? <EmptyHint text="Nenhum usuário cadastrado." /> : null}
      </div>
    </div>
  );
}

function StudentEditor({
  draft,
  setDraft,
  preview,
  setPreview,
  setPhotoFile,
  onSave,
  canEdit,
  editingStudent,
}: {
  draft: StudentDraft;
  setDraft: React.Dispatch<React.SetStateAction<StudentDraft>>;
  preview: string;
  setPreview: React.Dispatch<React.SetStateAction<string>>;
  setPhotoFile: React.Dispatch<React.SetStateAction<File | null>>;
  onSave: () => void;
  canEdit: boolean;
  editingStudent: Student | null;
}) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  async function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPreview(URL.createObjectURL(file));
  }

  return (
    <div className="editor-layout">
      <div className="card-stack">
        <div className="rounded-[28px] border border-white/10 bg-black/20 p-4">
          <div className="mb-4 flex items-center justify-center">
            {preview ? <img src={preview.startsWith("blob:") ? preview : `/${preview.replace(/^\/+/, "")}`} alt="Prévia" className="h-48 w-48 rounded-3xl border border-white/10 object-cover" /> : <div className="grid h-48 w-48 place-items-center rounded-3xl border border-dashed border-white/10 bg-white/5 text-4xl font-semibold text-zinc-100">{initials(draft.name)}</div>}
          </div>
          <div className="form-stack form-stack-tight">
            <button
              type="button"
              disabled={!canEdit}
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Upload className="h-4 w-4" />
              Substituir foto
            </button>
            <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handlePhotoChange} />
            <div className="text-xs text-zinc-500">{draft.photo || "Nenhuma foto cadastrada"}</div>
          </div>
        </div>
      </div>

      <div className="form-stack">
        <Field label="Nome">
          <input
            value={draft.name}
            onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
            disabled={!canEdit}
            className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
            placeholder="Nome"
          />
        </Field>
        <div className="date-range-grid">
          <Field label="Ordem">
            <input
              value={draft.order}
              onChange={(event) => setDraft((current) => ({ ...current, order: event.target.value }))}
              disabled={!canEdit}
              inputMode="numeric"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
              placeholder="0"
            />
          </Field>
          <Field label="Telefone">
            <input
              value={draft.phone}
              onChange={(event) => setDraft((current) => ({ ...current, phone: event.target.value }))}
              disabled={!canEdit}
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
              placeholder="+55 (12) 34567-8912"
            />
          </Field>
        </div>
        <Field label="E-mail">
          <input
            value={draft.email}
            onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))}
            disabled={!canEdit}
            className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
            placeholder="nome@empresa.com"
          />
        </Field>
        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
            <input
              type="checkbox"
              checked={draft.active}
              onChange={(event) => setDraft((current) => ({ ...current, active: event.target.checked }))}
              disabled={!canEdit}
            />
            Ativo na fila
          </label>
          {editingStudent ? (
            <div className="text-xs text-zinc-500">ID {editingStudent.id}</div>
          ) : null}
        </div>
        <button
          type="button"
          disabled={!canEdit}
          onClick={onSave}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Save className="h-4 w-4" />
          Salvar colaborador
        </button>
      </div>
    </div>
  );
}

function UserEditor({
  draft,
  setDraft,
  canEdit,
  onSave,
}: {
  draft: UserDraft;
  setDraft: React.Dispatch<React.SetStateAction<UserDraft>>;
  canEdit: boolean;
  onSave: () => void;
}) {
  return (
    <div className="grid gap-4">
      <Field label="Nome">
        <input
          value={draft.name}
          onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
          disabled={!canEdit}
          className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
          placeholder="Nome exibido"
        />
      </Field>
      <Field label="Usuário">
        <input
          value={draft.username}
          onChange={(event) => setDraft((current) => ({ ...current, username: event.target.value }))}
          disabled={!canEdit}
          className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
          placeholder="usuario"
        />
      </Field>
      <Field label="Perfil">
        <select
          value={draft.role}
          onChange={(event) => setDraft((current) => ({ ...current, role: event.target.value as UserDraft["role"] }))}
          disabled={!canEdit}
          className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
        >
          <option value="viewer">Somente visualizar</option>
          <option value="editor">Pode alterar</option>
          <option value="admin">Administrador</option>
        </select>
      </Field>
      <Field label="Senha">
        <input
          value={draft.password}
          onChange={(event) => setDraft((current) => ({ ...current, password: event.target.value }))}
          disabled={!canEdit}
          type="password"
          className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-4 text-sm outline-none transition focus:border-sky-500/40"
          placeholder="Deixe em branco para manter a senha"
        />
      </Field>
      <button
        type="button"
        disabled={!canEdit}
        onClick={onSave}
        className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#111111] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Save className="h-4 w-4" />
        Salvar usuário
      </button>
    </div>
  );
}

async function fileToDataUrl(file: File) {
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler imagem"));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(<App />);
}


