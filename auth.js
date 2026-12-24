"use strict";

const SUPABASE_URL = "https://ptxmyaqcqhqwkhwmhjob.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_zoXFcbDrzIIw8QILvMZnsA_3MwbvNSW";

const cloud = (() => {
  let client, view, active, leaving = false;
  const labels = {
    saved: "Guardado automático ✓", pending: "Guardando...",
    offline: "Sin conexión (guardado local, se sincronizará al volver)", error: "Reintentar guardado"
  };
  const stamp = () => new Date().toISOString();
  const cacheKey = id => `maynerops_v1_${id}`;
  const authKey = "sb-ptxmyaqcqhqwkhwmhjob-auth-token";
  const unavailable = "No se pudo cargar Supabase. Comprueba tu conexión y vuelve a cargar la página.";

  function explain(error) {
    const code = error?.code;
    const reason = String(code || "") + " " + String(error?.message || "");
    if (/PGRST205|42P01|schema cache/i.test(reason)) return "Falta la tabla de progreso en Supabase. Contacta al administrador.";
    if (/42501|permission denied|row.level/i.test(reason)) return "No hay permiso para guardar este progreso. Vuelve a iniciar sesión.";
    if (/invalid.credentials|invalid login/i.test(reason)) return "El correo o la contraseña son incorrectos.";
    if (/already|user_exists/i.test(reason)) return "Ese correo ya está registrado. Inicia sesión.";
    if (/weak.password|at least|too short/i.test(reason)) return "Usa una contraseña de al menos 6 caracteres.";
    if (/email.not.confirmed/i.test(reason)) return "Confirma tu correo antes de iniciar sesión. Revisa también el correo no deseado.";
    if (/rate.limit|too many/i.test(reason) || error?.status === 429) return "Demasiados intentos. Espera unos minutos y vuelve a intentarlo.";
    if (/invalid.email|email.address.invalid/i.test(reason)) return "Revisa el formato de tu correo electrónico.";
    if (/signup.disabled/i.test(reason)) return "El registro está desactivado temporalmente.";
    if (/JWT|refresh.token|session.not.found/i.test(reason)) return "Tu sesión venció. Inicia sesión de nuevo.";
    if (code === "incompatible") return "El formato del progreso no es compatible. No se ha sobrescrito ningún dato.";
    if (!navigator.onLine || /network|timeout|fetch|offline|abort/i.test(reason)) return "No se pudo establecer conexión. Revisa tu red e inténtalo de nuevo.";
    return "No se pudo completar la solicitud. Vuelve a intentarlo.";
  }

  function status(state, name) {
    if (active !== state) return;
    state.status = name;
    view.status(labels[name], name);
  }

  function readCache(id) {
    try {
      const entry = JSON.parse(localStorage.getItem(cacheKey(id)));
      return entry && view.valid(entry.data) ? entry : null;
    } catch { return null; }
  }

  function persist(state) {
    const {data, dirty, remoteTime} = state;
    try {
      localStorage.setItem(cacheKey(state.id), JSON.stringify({data, dirty, remoteTime}));
      state.cached = true;
    } catch {
      state.cached = false;
      view.toast("No hay espacio local. Espera a que se guarde en la nube antes de salir.");
    }
  }

  function change(data) {
    const state = active;
    if (!state || leaving || !state.ready) return;
    data.clientUpdatedAt = stamp();
    state.data = data;
    state.dirty = true;
    state.revision++;
    persist(state);
    clearTimeout(state.timer);
    status(state, navigator.onLine ? "pending" : state.cached ? "offline" : "error");
    state.timer = setTimeout(() => sync(), 450);
  }

  // Una única instantánea pendiente por usuario. Cada petición conserva su propio
  // identificador de sesión y revisión para descartar respuestas tardías.
  async function transfer(state) {
    if (!navigator.onLine) throw new Error("offline");
    status(state, "pending");
    const {data:sessionData,error:sessionError} = await client.auth.getSession();
    if (active !== state) return;
    if (sessionError) throw sessionError;
    if (sessionData.session?.user.id !== state.id) {
      restore(sessionData.session);
      return;
    }
    const {data:row, error} = await client.from("user_progress")
      .select("data,updated_at").eq("user_id", state.id).maybeSingle();
    if (active !== state) return;
    if (error) throw error;
    if (row && !view.valid(row.data)) throw {code:"incompatible"};

    const newerCloud = row && Date.parse(row.updated_at) > Date.parse(state.data?.clientUpdatedAt);
    if (row && (!state.dirty || newerCloud)) {
      const conflict = state.dirty && row.data.clientUpdatedAt !== state.data.clientUpdatedAt;
      const refresh = !state.ready || state.remoteTime !== row.updated_at || conflict;
      if (refresh) state.data = row.data;
      state.remoteTime = row.updated_at;
      state.ready = true;
      state.dirty = false;
      persist(state);
      if (!leaving && refresh) view.show(state.data, state.id);
      if (!leaving && conflict) view.toast("Se cargó la versión más reciente de la nube.");
      status(state, "saved");
      return;
    }

    if (!state.data) {
      const profile = state.user.user_metadata?.profile;
      if (!view.validProfile(profile)) {
        view.setup(state.id);
        return;
      }
      state.data = view.blank(profile);
    }
    if (!state.ready) {
      state.ready = true;
      state.dirty = true;
      persist(state);
      view.show(state.data, state.id);
    }
    const revision = state.revision;
    const updated_at = stamp();
    const payload = {user_id:state.id, data:structuredClone(state.data), updated_at};
    const result = await client.from("user_progress").upsert(payload, {onConflict:"user_id"});
    if (active !== state) return;
    if (result.error) throw result.error;
    state.retryDelay = 0;
    state.remoteTime = updated_at;
    if (revision !== state.revision) {
      state.again = true;
      return;
    }
    state.dirty = false;
    persist(state);
    status(state, "saved");
  }

  function sync(refresh = false) {
    const state = active;
    if (!state || (!refresh && !state.dirty)) return Promise.resolve();
    clearTimeout(state.timer);
    if (state.running) {
      state.again = true;
      return state.running;
    }
    state.running = transfer(state).catch(error => {
      if (active !== state || leaving) return;
      if (!state.ready && state.data) {
        state.ready = true;
        view.show(state.data, state.id);
      }
      const message = explain(error);
      if (!state.ready) view.failure(message);
      const transient = !navigator.onLine || /network|timeout|fetch|offline|abort/i.test(error?.message) ||
        error?.status >= 500 || error?.code === "PGRST000";
      if (state.ready && !transient) view.toast(message);
      status(state, transient && state.cached ? "offline" : "error");
      // Algunos cortes no generan el evento online (p. ej., wifi sin salida).
      if (transient && navigator.onLine) {
        state.retryDelay = Math.min((state.retryDelay || 1200) * 2, 30000);
        state.timer = setTimeout(() => { if (active === state) sync(true); }, state.retryDelay);
      }
    }).finally(() => {
      state.running = null;
      if (active === state && state.again) {
        state.again = false;
        return sync();
      }
    });
    return state.running;
  }

  function reset() {
    if (active) clearTimeout(active.timer);
    active = null;
    view.clear();
  }

  function restore(session) {
    if (leaving) return;
    const user = session?.user;
    if (!user) {
      reset();
      view.login();
      return;
    }
    if (active?.id === user.id) return;
    reset();
    view.loading();
    const cache = readCache(user.id);
    active = {
      user, id:user.id, data:cache?.data, dirty:cache?.dirty === true,
      remoteTime:cache?.remoteTime, revision:0, ready:false, cached:!!cache
    };
    sync(true);
  }

  async function connect(ui) {
    view = ui;
    try {
      if (!window.supabase) {
        const sdk = document.querySelector("#supabase-sdk");
        await new Promise((resolve,reject) => {
          sdk.addEventListener("load", resolve, {once:true});
          sdk.addEventListener("error", reject, {once:true});
          setTimeout(reject, 7500);
        });
      }
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:authKey},
        global:{fetch:(url,options = {}) => {
          const ctrl = new AbortController();
          const timeout = setTimeout(() => ctrl.abort(), 16000);
          options.signal?.addEventListener("abort", () => ctrl.abort(), {once:true});
          const keepalive = document.hidden && options.method === "POST" &&
            String(url).includes("/user_progress") && (options.body?.length || 0) < 48000;
          return fetch(url, {...options, signal:ctrl.signal, keepalive}).finally(() => clearTimeout(timeout));
        }}
      });
      client.auth.onAuthStateChange((event,session) => {
        if (leaving || !["SIGNED_IN","SIGNED_OUT","TOKEN_REFRESHED"].includes(event)) return;
        setTimeout(() => restore(session), 0);
      });
      const {data,error} = await client.auth.getSession();
      if (error) throw error;
      restore(data.session);
    } catch (error) { view.login(client ? explain(error) : unavailable); }
  }

  async function authenticate(email,password,profile) {
    if (!client) return unavailable;
    if (leaving) return "Espera a que termine el cierre de sesión.";
    if (!navigator.onLine) return "Necesitas conexión para acceder a tu cuenta.";
    try {
      const result = profile ?
        await client.auth.signUp({email,password,options:{data:{profile},emailRedirectTo:location.href.split(/[?#]/)[0]}}) :
        await client.auth.signInWithPassword({email,password});
      if (result.error) throw result.error;
      if (!result.data.session) {
        if (result.data.user?.identities?.length === 0) return "Ese correo ya está registrado. Inicia sesión.";
        view.login("Revisa tu correo para confirmar la cuenta antes de entrar.");
      } else restore(result.data.session);
    } catch (error) { return explain(error); }
  }

  async function logout() {
    if (leaving) return;
    leaving = true;
    const pending = sync();
    view.login();
    await Promise.race([pending, new Promise(resolve => setTimeout(resolve, 2200))]);
    if (active) clearTimeout(active.timer);
    active = null;
    let warning;
    try {
      const {error} = await client.auth.signOut({scope:"local"});
      if (error) throw error;
    } catch {
      // Si Auth no responde, evitar que el navegador restaure la sesión al recargar.
      try { localStorage.removeItem(authKey); } catch {}
      warning = "Sesión cerrada en este dispositivo. No se pudo confirmar la revocación en el servidor.";
    }
    leaving = false;
    if (warning) view.toast(warning);
  }

  const flush = () => { if (active?.dirty) sync(); };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flush();
    else if (active?.ready && navigator.onLine) sync(true);
  });
  window.addEventListener("pagehide",flush);
  window.addEventListener("pageshow",event => {
    if (event.persisted && client) {
      reset();
      view.loading();
      client.auth.getSession().then(({data})=>restore(data.session))
        .catch(error=>view.login(explain(error)));
    }
  });
  window.addEventListener("beforeunload",flush);
  window.addEventListener("online",() => sync(true));
  window.addEventListener("offline",() => {
    if (active) status(active, active.cached ? "offline" : "error");
  });
  window.addEventListener("storage",event => {
    if (!active || event.key !== cacheKey(active.id) || !event.newValue) return;
    const entry = readCache(active.id);
    if (entry && Date.parse(entry.data.clientUpdatedAt) > Date.parse(active.data?.clientUpdatedAt)) {
      active.revision++;
      Object.assign(active,entry);
      view.show(active.data,active.id);
      if (entry.dirty) sync();
      else status(active,"saved");
    }
  });
  return {connect,authenticate,logout,change,retry:()=>sync(true),
    setup(profile) {
      if (!active || active.ready) return;
      active.ready = true;
      change(view.blank(profile));
      view.show(active.data, active.id);
    },
    badge:()=>[labels[active?.status] || labels.pending,active?.status || "pending"]
  };
})();
