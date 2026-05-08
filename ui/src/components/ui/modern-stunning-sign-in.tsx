import * as React from "react";
import { ArrowRight, LoaderCircle, LogIn, ShieldCheck } from "lucide-react";

type SignInMode = "login" | "bootstrap";

type Props = {
  mode: SignInMode;
  loading?: boolean;
  error?: string;
  onSubmit: (payload: { username: string; password: string; name?: string }) => Promise<void> | void;
  onSwitchMode?: () => void;
};

const SignIn1 = ({ mode, loading, error, onSubmit, onSwitchMode }: Props) => {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [localError, setLocalError] = React.useState("");

  const currentError = error || localError;

  const validate = () => {
    if (!username.trim() || !password.trim()) {
      setLocalError("Preencha usuario e senha.");
      return false;
    }
    if (mode === "bootstrap" && !name.trim()) {
      setLocalError("Preencha o nome do primeiro administrador.");
      return false;
    }
    setLocalError("");
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    await onSubmit({
      username: username.trim(),
      password: password.trim(),
      name: name.trim()
    });
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#121212] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-[420px] rounded-[28px] border border-white/10 bg-gradient-to-r from-white/10 to-[#121212] p-8 shadow-soft backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 shadow-lg">
              <img src="/pao.png" alt="A boa do pão" className="h-8 w-8 object-contain" />
            </div>
          </div>
          <h1 className="mb-2 text-center text-2xl font-semibold">A boa do pão</h1>
          <p className="mb-6 text-center text-sm text-zinc-300">
            {mode === "bootstrap"
              ? "Crie o primeiro administrador para liberar o acesso."
              : "Entre com seu usuario e senha para acessar a plataforma."}
          </p>

          <div className="flex flex-col gap-4">
            {mode === "bootstrap" && (
              <label className="grid gap-2 text-sm text-zinc-200">
                Nome
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nome exibido"
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-white/30 focus:ring-2 focus:ring-white/20"
                />
              </label>
            )}

            <label className="grid gap-2 text-sm text-zinc-200">
              Usuário
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="usuario"
                autoComplete="username"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-white/30 focus:ring-2 focus:ring-white/20"
              />
            </label>

            <label className="grid gap-2 text-sm text-zinc-200">
              Senha
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="senha"
                type="password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-white/30 focus:ring-2 focus:ring-white/20"
              />
            </label>

            {currentError ? <div className="text-sm text-red-400">{currentError}</div> : null}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="flex h-11 items-center justify-center gap-2 rounded-full bg-white/10 px-5 text-sm font-medium transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
              {mode === "bootstrap" ? "Criar primeiro usuario" : "Entrar"}
            </button>

            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#232526] to-[#2d2e30] px-5 text-sm font-medium text-white transition hover:brightness-110"
            >
              <ShieldCheck className="h-4 w-4" />
              Continuar com Google
            </button>

            {onSwitchMode ? (
              <button
                type="button"
                onClick={onSwitchMode}
                className="flex items-center justify-center gap-2 text-xs text-zinc-300 underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                {mode === "bootstrap" ? "Voltar ao login" : "Criar primeiro usuario"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export { SignIn1 };
