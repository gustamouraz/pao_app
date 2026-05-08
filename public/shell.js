(function () {
  const root = document.getElementById("root");
  const state = {
    loading: true,
    busy: false,
    error: "",
    auth: null,
    viewMode: "login",
    legacyLoaded: false,
    form: { username: "", password: "", name: "" }
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function roleLabel(role) {
    if (role === "admin") return "Administrador";
    if (role === "editor") return "Pode alterar";
    return "Somente visualizar";
  }

  function fetchJson(path, options = {}, timeoutMs = 6000) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    return fetch(path, {
      credentials: "same-origin",
      signal: controller.signal,
      ...options
    })
      .then(async (response) => {
        const text = await response.text();
        let data = {};
        if (text) {
          try {
            data = JSON.parse(text);
          } catch {
            data = { raw: text };
          }
        }
        if (!response.ok) {
          throw new Error(data.error || "Falha na autenticacao");
        }
        return data;
      })
      .finally(() => window.clearTimeout(timer));
  }

  function setState(patch) {
    Object.assign(state, patch);
    render();
  }

  function setForm(patch) {
    Object.assign(state.form, patch);
    render();
  }

  function loadingView() {
    return `
      <div class="flex min-h-screen items-center justify-center bg-[#111111] text-white">
        <div class="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
          <img src="/loading.gif" alt="Carregando" class="h-40 w-auto max-w-[80vw] rounded-lg object-cover">
          <div class="text-sm text-zinc-300">Carregando...</div>
          ${state.error ? `<div class="max-w-sm text-center text-sm text-red-400">${escapeHtml(state.error)}</div>` : ""}
          <button id="retry-auth" type="button" class="mt-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">Tentar novamente</button>
        </div>
      </div>
    `;
  }

  function signInView() {
    const mode = state.viewMode;
    return `
      <div class="flex min-h-screen w-full items-center justify-center bg-[#121212] px-4 py-8 text-white">
        <div class="w-full max-w-[420px] rounded-[28px] border border-white/10 bg-gradient-to-r from-white/10 to-[#121212] p-8 shadow-soft backdrop-blur-sm">
          <div class="mb-6 flex items-center justify-center">
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 shadow-lg">
              <img src="/pao.png" alt="A boa do pão" class="h-8 w-8 object-contain">
            </div>
          </div>
          <h1 class="mb-2 text-center text-2xl font-semibold">A boa do pão</h1>
          <p class="mb-6 text-center text-sm text-zinc-300">${mode === "bootstrap" ? "Crie o primeiro administrador para liberar o acesso." : "Entre com seu usuario e senha para acessar a plataforma."}</p>

          <form id="auth-form" class="flex flex-col gap-4">
            ${mode === "bootstrap" ? `
              <label class="grid gap-2 text-sm text-zinc-200">
                Nome
                <input name="name" value="${escapeHtml(state.form.name)}" placeholder="Nome exibido" class="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-white/30 focus:ring-2 focus:ring-white/20">
              </label>
            ` : ""}

            <label class="grid gap-2 text-sm text-zinc-200">
              Usuário
              <input name="username" value="${escapeHtml(state.form.username)}" placeholder="usuario" autocomplete="username" class="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-white/30 focus:ring-2 focus:ring-white/20">
            </label>

            <label class="grid gap-2 text-sm text-zinc-200">
              Senha
              <input name="password" value="${escapeHtml(state.form.password)}" placeholder="senha" type="password" autocomplete="current-password" class="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-white/30 focus:ring-2 focus:ring-white/20">
            </label>

            ${state.error ? `<div class="text-sm text-red-400">${escapeHtml(state.error)}</div>` : ""}

            <button type="submit" ${state.busy ? "disabled" : ""} class="flex h-11 items-center justify-center gap-2 rounded-full bg-white/10 px-5 text-sm font-medium transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60">
              ${state.busy ? "Carregando..." : mode === "bootstrap" ? "Criar primeiro usuario" : "Entrar"}
            </button>

            <button type="button" class="flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#232526] to-[#2d2e30] px-5 text-sm font-medium text-white transition hover:brightness-110">
              Continuar com Google
            </button>

            ${state.auth && !state.auth.bootstrapRequired ? `
              <button id="toggle-mode" type="button" class="text-xs text-zinc-300 underline decoration-white/30 underline-offset-4 hover:text-white">
                ${mode === "bootstrap" ? "Voltar ao login" : "Criar primeiro usuario"}
              </button>
            ` : ""}
          </form>
        </div>
      </div>
    `;
  }

  function appView() {
    const user = state.auth && state.auth.user;
    const displayName = user && (user.name || user.username) ? user.name || user.username : "Usuário";
    const userRole = user ? roleLabel(user.role) : "Somente visualizar";
    return `
      <div class="min-h-screen bg-[#111111] text-zinc-100">
        <header class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6 lg:px-8">
          <div class="flex items-center gap-3">
            <img src="/pao.png" alt="A boa do pão" class="h-11 w-11 object-contain">
            <div>
              <h1 class="text-2xl font-semibold leading-tight sm:text-3xl">A boa do pão</h1>
              <p class="text-sm text-zinc-400">${escapeHtml(displayName)} • ${escapeHtml(userRole)}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button id="refresh-legacy" type="button" class="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 text-sm hover:bg-white/10">Atualizar painel</button>
            <button id="logout" type="button" class="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 text-sm hover:bg-white/10">Sair</button>
          </div>
        </header>

        <main class="h-[calc(100vh-81px)] min-h-[560px] p-4 sm:p-6 lg:p-8">
          <div class="mb-3 flex items-center justify-between gap-3 text-sm text-zinc-400">
            <span></span>
            <a href="/legacy/index.html" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10">Abrir painel legado</a>
          </div>
          <div id="legacyMount" class="h-[calc(100%-28px)] w-full overflow-auto rounded-2xl border border-white/10 bg-[#0f0f0f] shadow-soft"></div>
        </main>

        ${state.busy ? `
          <div class="fixed inset-0 z-50 grid place-items-center bg-black/65">
            <div class="rounded-2xl border border-white/10 bg-[#1b1b1b] p-4 shadow-soft">
              <img src="/loading.gif" alt="Carregando" class="h-40 w-auto max-w-[80vw] rounded-lg object-cover">
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function wireLoading() {
    const retry = document.getElementById("retry-auth");
    if (retry) {
      retry.addEventListener("click", () => refreshAuth());
    }
  }

  function wireSignIn() {
    const form = document.getElementById("auth-form");
    if (!form) return;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const username = String(formData.get("username") || "").trim();
      const password = String(formData.get("password") || "").trim();
      const name = String(formData.get("name") || "").trim();
      if (!username || !password) {
        setState({ error: "Preencha usuario e senha." });
        return;
      }
      if (state.viewMode === "bootstrap" && !name) {
        setState({ error: "Preencha o nome do primeiro administrador." });
        return;
      }
      setState({ busy: true, error: "" });
      try {
        const endpoint = state.viewMode === "bootstrap" ? "/api/bootstrap-admin" : "/api/login";
        const body = state.viewMode === "bootstrap" ? { username, password, name } : { username, password };
        await fetchJson(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        }, 10000);
        const auth = await fetchJson("/api/auth/status");
        setState({ auth, legacyLoaded: false, error: "" });
      } catch (error) {
        setState({ error: error instanceof Error ? error.message : "Falha na autenticacao" });
      } finally {
        setState({ busy: false });
      }
    });

    const toggle = document.getElementById("toggle-mode");
    if (toggle) {
      toggle.addEventListener("click", () => {
        setState({ viewMode: state.viewMode === "login" ? "bootstrap" : "login", error: "" });
      });
    }
  }

  function wireApp() {
    const refreshBtn = document.getElementById("refresh-legacy");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        state.legacyLoaded = false;
        mountLegacyApp(true);
      });
    }
    const logoutBtn = document.getElementById("logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        setState({ busy: true });
        try {
          await fetchJson("/api/logout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: "{}"
          });
          setState({
            auth: null,
            error: "",
            viewMode: "login",
            legacyLoaded: false
          });
        } catch (error) {
          setState({ error: error instanceof Error ? error.message : "Falha ao sair" });
        } finally {
          setState({ busy: false });
        }
      });
    }
  }

  async function mountLegacyApp(forceReload = false) {
    if (!state.auth || !state.auth.authenticated) {
      return;
    }
    const host = document.getElementById("legacyMount");
    if (!host) {
      return;
    }
    host.innerHTML = `
      <div class="p-6 text-sm text-zinc-400">
        Carregando dados...
      </div>
    `;
    try {
      const response = await fetch("/legacy/index.html?v=20260508-3", { credentials: "same-origin" });
      const html = await response.text();
      const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
      const legacyBody = bodyMatch ? bodyMatch[1] : html;
      host.innerHTML = legacyBody.replace(/<script[\s\S]*?<\/script>/gi, "");
      const existingScript = document.getElementById("legacy-app-script");
      if (existingScript) {
        existingScript.remove();
      }
      const script = document.createElement("script");
      script.id = "legacy-app-script";
      script.type = "module";
      script.src = `/app.js?v=20260508-3${forceReload ? `&t=${Date.now()}` : ""}`;
      document.body.appendChild(script);
      state.legacyLoaded = true;
    } catch (error) {
      host.innerHTML = `
        <div class="p-6 text-sm text-red-400">
          Falha ao carregar o painel legado: ${escapeHtml(error instanceof Error ? error.message : "erro desconhecido")}
        </div>
      `;
    }
  }

  function render() {
    if (state.loading) {
      root.innerHTML = loadingView();
      wireLoading();
      return;
    }
    if (!state.auth || !state.auth.authenticated) {
      root.innerHTML = signInView();
      wireSignIn();
      return;
    }
    root.innerHTML = appView();
    wireApp();
    if (!state.legacyLoaded) {
      void mountLegacyApp(true);
    }
  }

  async function refreshAuth() {
    setState({ loading: true, error: "" });
    try {
      const auth = await fetchJson("/api/auth/status");
      setState({
        auth,
        viewMode: auth.bootstrapRequired ? "bootstrap" : state.viewMode,
        loading: false,
        error: ""
      });
    } catch (error) {
      setState({
        auth: { authenticated: false, bootstrapRequired: false, user: null },
        loading: false,
        error: error instanceof Error ? error.message : "Falha na autenticacao"
      });
    }
  }

  render();
  void refreshAuth();
})();
