"use strict";

const SUPABASE_URL = "https://ptxmyaqcqhqwkhwmhjob.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_zoXFcbDrzIIw8QILvMZnsA_3MwbvNSW";

// Se conservan los campos desconocidos. Un formato ambiguo detiene la escritura.
function newEnrollment(profile, previous={}, key=""){
  const id=String(profile.schoolId).toUpperCase();
  if(!Object.hasOwn(escuelas,id))throw Error("Escuela desconocida");
  const s=escuelas[id], schoolId=id.toLowerCase();
  const specialty=id==="ESMENA"?(profile.specialty||"Cubierta"):"";
  const enrollmentId=key||schoolId+"-"+crypto.randomUUID();
  const addedAt=previous.addedAt||profile.createdAt||new Date().toISOString();
  const entries=(value,fallback)=>{
    if(value==null)return fallback;
    if(Array.isArray(value))return value;
    if(typeof value!=="object")throw Error("Lista incompatible");
    if(!Object.keys(value).length)return fallback;
    // Un objeto con claves no numéricas no debe reordenar marcas o etapas.
    if(value===previous.physicalTargets||value===previous.processTimeline){
      if(!Object.keys(value).every((k,i)=>k===String(i)))throw Error("Orden de lista desconocido");
      return Object.values(value);
    }
    return Object.entries(value).map(([id,row])=>{
      if(typeof row==="boolean")return {id,text:id,done:row};
      return {id,...row};
    });
  };
  const checklist=list=>list.map(text=>({text,done:false}));
  const stages=entries(previous.processTimeline,[]);
  const base={
    label:id+(specialty?" — "+specialty:""), targetDate:"",
    requirements:{}, convocatoriaNotes:"", physicalLogs:[], trainingPlan:{},
    academicProgress:{}, dailySchedule:{}, pomodoroSessions:0, academicDoubts:[],
    questionBank:[], wrongQuestions:[], quizHistory:[], psychLogs:{}, attentionBestScore:0,
    ...previous, enrollmentId, schoolId, forceId:forceIds[s.f], category:s.categoria, specialty, addedAt,
    habits:{definitions:[...DATOS.habitos],checks:{},...previous.habits},
    physicalTargets:entries(previous.physicalTargets,[...s.metas]),
    documents:entries(previous.documents,checklist([...documentosBase,...documentosEscuela[id]])),
    medicalChecklist:entries(previous.medicalChecklist,checklist([...preparacionMedica,revisionPorFuerza[s.f]])),
    dayDChecklist:entries(previous.dayDChecklist,checklist(DATOS.dayD)),
    processTimeline:etapasIngreso.map((_,i)=>({status:0,date:"",note:"",...stages[i]}))
  };
  for(const field of ["documents","medicalChecklist","dayDChecklist"]){
    base[field].forEach((row,i)=>row.id??=field+"-"+i);
  }
  base.requirements.items?.forEach((row,i)=>row.id??="req-"+i);
  if(stages.length>etapasIngreso.length)throw Error("Etapas incompatibles");
  return base;
}
function migrateProgress(input){
  const raw=structuredClone(input);
  if(![1,2].includes(raw?.schemaVersion))throw Error("Versión incompatible");
  const legacy=raw.schemaVersion===1;
  if(!legacy&&(!raw.enrollments||Array.isArray(raw.enrollments)||typeof raw.enrollments!=="object"))throw Error("Faltan progresos");
  const p=raw.account||raw.profile;
  const account={createdAt:raw.clientUpdatedAt||new Date().toISOString(),...p};
  if(legacy){
    for(const k of ["schoolId","forceId","category","specialty"])delete account[k];
  }
  const result={...(legacy?{}:raw),schemaVersion:2,account,enrollments:{},
    clientUpdatedAt:raw.clientUpdatedAt||account.createdAt};
  const active=legacy?raw.profile.schoolId:raw.activeEnrollmentId||raw.activeSchoolId;
  delete result.activeSchoolId;
  // v1 guardaba las listas separadas, pero un solo historial global.
  const source=legacy?Object.fromEntries([...new Set([active,...Object.keys(raw.admissions||{}),
    ...Object.keys(raw.requirements||{})])].map(k=>[k,k===active?raw:{}])):raw.enrollments;
  for(const [key,entry] of Object.entries(source)){
    if(!entry||Array.isArray(entry)||typeof entry!=="object")throw Error("Progreso incompatible");
    const id=String(entry.schoolId||key.split("-")[0]).toUpperCase();
    const info=legacy?(id===active?raw.profile:{schoolId:id}):{...entry,schoolId:id};
    const prev={...entry};
    if(legacy){
      const a=raw.admissions?.[id];
      for(const field of ["profile","admissions","schemaVersion","clientUpdatedAt"])delete prev[field];
      prev.requirements=raw.requirements?.[id]?{items:raw.requirements[id]}:{};
      if(a)Object.assign(prev,{documents:a.documents,medicalChecklist:a.medical,
        processTimeline:a.stages,convocatoriaNotes:a.updates});
    }
    if(prev.requirements&&typeof prev.requirements!=="object")throw Error("Requisitos inválidos");
    if(Array.isArray(prev.requirements))prev.requirements={items:prev.requirements};
    if(prev.requirements?.[id]&&!prev.requirements.items){
      prev.requirements.items=prev.requirements[id];
      delete prev.requirements[id];
    }
    prev.addedAt??=info.createdAt||account.createdAt;
    if(!legacy&&prev.admissions?.[id]){
      const a=prev.admissions[id];
      prev.documents??=a.documents;
      prev.medicalChecklist??=a.medical;
      prev.processTimeline??=a.stages;
      prev.convocatoriaNotes??=a.updates||"";
    }
    let uid=entry.enrollmentId||key;
    if(uid.toUpperCase()===id)uid=id.toLowerCase()+"-legacy";
    if(!/^[a-z0-9][a-z0-9_-]{0,119}$/i.test(uid)||uid in result.enrollments)throw Error("Identificador inválido");
    result.enrollments[uid]=newEnrollment(info,prev,uid);
    if(key===active||(active&&entry.enrollmentId===active)||
      (active?.toUpperCase()===id&&key.toUpperCase()===id))result.activeEnrollmentId=uid;
  }
  result.activeEnrollmentId??=Object.keys(result.enrollments)[0];
  if(legacy&&raw.mixedQuizzes){
    // Los quizzes antiguos sí identificaban escuela y especialidad.
    const current=result.enrollments[result.activeEnrollmentId];
    current.mixedQuizzes={};
    for(const [date,items] of Object.entries(raw.mixedQuizzes)){
      for(const [tag,quiz] of Object.entries(items)){
        const [id,specialty=""]=tag.split("-");
        if(!Object.hasOwn(escuelas,id))throw Error("Quiz sin escuela");
        let target=Object.values(result.enrollments).find(e=>e.schoolId===id.toLowerCase()&&e.specialty===specialty);
        if(!target){
          const uid=id.toLowerCase()+"-legacy-"+(specialty==="Máquinas"?"maq":"base");
          if(result.enrollments[uid])throw Error("Quiz ambiguo");
          target=newEnrollment({schoolId:id,specialty,createdAt:account.createdAt},{},uid);
          result.enrollments[uid]=target;
        }
        target.mixedQuizzes??={};
        if(!/^\d{4}-\d\d-\d\d$/.test(date))throw Error("Fecha no válida");
        (target.mixedQuizzes[date]??={})[tag]=quiz;
      }
    }
  }
  return result;
}

// Fusión a tres bandas. Un borrado solo gana si el otro lado no editó ese
// registro. Las listas con identidad se comparan por id, nunca por posición.
function mergeProgress(base,local,remote){
  if(!base||!remote)return null;
  const object=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
  const same=(a,b)=>a===b||!!(a&&b&&typeof a==="object"&&typeof b==="object"&&
    Array.isArray(a)===Array.isArray(b)&&Object.keys(a).length===Object.keys(b).length&&
    Object.keys(a).every(k=>Object.hasOwn(b,k)&&same(a[k],b[k])));
  function merge(a,l,r,key="",parent=""){
    if(same(l,r)||same(a,r))return l;
    if(same(a,l))return r;
    if(["clientUpdatedAt","writeId","activeEnrollmentId"].includes(key))return l;
    if(key==="attentionBestScore")return Math.max(l,r);
    if(object(l)&&object(r)&&(a===undefined||object(a))){
      const entries=[];
      for(const k of new Set([...Object.keys(l),...Object.keys(r)])){
        const own=x=>x&&Object.hasOwn(x,k)?x[k]:undefined;
        const value=merge(own(a),own(l),own(r),k,key);
        if(value!==undefined)entries.push([k,value]);
      }
      return Object.fromEntries(entries);
    }
    if(Array.isArray(l)&&Array.isArray(r)&&(a===undefined||Array.isArray(a))){
      const initial=a||[];
      if(parent==="checks"||parent==="practiceDays"){
        return [...new Set([...l,...r])].filter(i=>!initial.includes(i)||l.includes(i)&&r.includes(i));
      }
      if([...initial,...l,...r].every(v=>v&&typeof v.id==="string")){
        const byId=items=>Object.fromEntries(items.map(v=>[v.id,v]));
        const maps=[initial,l,r].map(byId);
        if(maps.some((m,i)=>Object.keys(m).length!==[initial,l,r][i].length))throw Error();
        return Object.values(merge(...maps,key,parent));
      }
      if(["definitions","physicalTargets","processTimeline"].includes(key)&&initial.length===l.length&&l.length===r.length)
        return l.map((v,i)=>merge(initial[i],v,r[i]));
      if(["questionBank","wrongQuestions"].includes(key)){
        const byQuestion=items=>Object.fromEntries(items.map(q=>[JSON.stringify([q.subject,q.question,q.options,q.answer]),q]));
        const maps=[initial,l,r].map(byQuestion);
        if(maps.some((m,i)=>Object.keys(m).length!==[initial,l,r][i].length))throw Error();
        return Object.values(merge(...maps,key,parent));
      }
    }
    throw Error("Ediciones incompatibles");
  }
  try{
    const merged=structuredClone(merge(base,local,remote));
    if(!Object.hasOwn(merged.enrollments,merged.activeEnrollmentId))return null;
    return merged;
  }catch{return null}
}

const cloud = (() => {
  let client, view, active, leaving = false;
  const labels = {
    saved: "Guardado automático ✓", pending: "Guardando...",
    offline: "Sin conexión (guardado local, se sincronizará al volver)", error: "Reintentar guardado"
  };
  const stamp = () => new Date().toISOString();
  const cacheKey = id => `maynerops_v2_${id}`;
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
      const entry = JSON.parse(localStorage.getItem(cacheKey(id)) ?? localStorage.getItem("maynerops_v1_"+id));
      if(entry){
        entry.data=migrateProgress(entry.data);
        if(entry.base&&!view.valid(entry.base))entry.base=null;
      }
      return entry && view.valid(entry.data) ? entry : null;
    } catch { return null; }
  }

  function persist(state) {
    const {data, dirty, remoteTime} = state;
    try {
      localStorage.setItem(cacheKey(state.id), JSON.stringify({data, dirty, remoteTime,base:dirty?state.base:undefined}));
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
    data.writeId=crypto.randomUUID();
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
    let incoming;
    if (row) {
      try { incoming=migrateProgress(row.data); } catch { throw {code:"incompatible"}; }
      if(!view.valid(incoming))throw {code:"incompatible"};
    }

    // La versión leída es la condición del UPDATE, nunca se decide por el reloj local.
    const version=row?.updated_at??null;
    // v1 guardaba el ISO enviado, PostgREST devuelve el mismo instante con +00:00.
    const changed=version!==(state.remoteTime??null)&&!(version&&state.remoteTime&&
      !/\.\d{4,}/.test(version)&&Date.parse(version)===Date.parse(state.remoteTime));
    if(state.dirty && changed){
      if(row && row.data.writeId && row.data.writeId===state.data.writeId){
        state.remoteTime=version;
        state.dirty=false;
      }else{
        const merged=mergeProgress(state.base,state.data,incoming);
        if(merged&&view.valid(merged)){
          state.base=structuredClone(incoming);
          state.data=merged;
          state.data.writeId=crypto.randomUUID();
          state.data.clientUpdatedAt=stamp();
          state.remoteTime=version;
          state.ready=true;
          persist(state);
          if(!leaving){
            view.show(merged,state.id);
            view.toast("Se combinaron tus cambios con los del otro dispositivo.");
          }
        }else{
          state.ready=true;
          state.conflict=true;
          state.conflictVersion=version;
          if(!leaving)view.show(state.data,state.id);
          status(state,"error");
          if(!leaving)view.conflict();
          return;
        }
      }
    }
    if(row && !state.dirty){
      const refresh=!state.ready||changed;
      if(refresh)state.data=incoming;
      state.base=structuredClone(incoming);
      state.remoteTime=version;
      state.ready=true;
      persist(state);
      if(!leaving&&refresh)view.show(state.data,state.id);
      status(state,"saved");
      return;
    }
    if(!row && state.remoteTime)throw {code:"incompatible"};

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
      state.data.writeId??=crypto.randomUUID();
      persist(state);
      view.show(state.data, state.id);
    }
    const revision = state.revision;
    const updated_at = new Date(Math.max(Date.now(),(Date.parse(version)||0)+1)).toISOString();
    const payload = {user_id:state.id, data:structuredClone(state.data), updated_at};
    const table=client.from("user_progress");
    // El upsert solo crea. Si la fila ya existía, PostgREST necesita un
    // UPDATE condicional para no pisar una edición entre SELECT y escritura.
    const request=row
      ?table.update({data:payload.data,updated_at}).eq("user_id",state.id).eq("updated_at",version)
      :table.upsert(payload,{onConflict:"user_id",ignoreDuplicates:true});
    const result=await request.select("updated_at").maybeSingle();
    if (active !== state) return;
    if(result.error?.code==="23505"||(!result.error&&!result.data)){
      if(state.failedVersion===version)throw {code:"42501"};
      state.failedVersion=version;
      state.again=true;
      return;
    }
    if (result.error) throw result.error;
    state.retryDelay = 0;
    delete state.failedVersion;
    state.remoteTime = result.data.updated_at;
    state.base=payload.data;
    if (revision !== state.revision) {
      persist(state);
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
    if (state.conflict) { status(state,"error"); if(!leaving)view.conflict(); return Promise.resolve(); }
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
      base:cache?.base||(!cache?.dirty&&cache?.data?structuredClone(cache.data):null),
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
          const keepalive = document.hidden && ["POST","PATCH"].includes(options.method) &&
            String(url).includes("/user_progress") && (options.body?.length || 0) < 48000;
          return fetch(url, {...options, signal:ctrl.signal, keepalive}).finally(() => clearTimeout(timeout));
        }}
      });
      client.auth.onAuthStateChange((event,session) => {
        if (leaving || !["SIGNED_IN","SIGNED_OUT","TOKEN_REFRESHED"].includes(event)) return;
        setTimeout(() => restore(session), 0);
      });
      const {data,error} = await Promise.race([
        client.auth.getSession(),
        new Promise((_,reject)=>setTimeout(()=>reject(Error("timeout")),18000))
      ]);
      if (error) throw error;
      restore(data.session);
    } catch (error) { if(!active)view.login(client ? explain(error) : unavailable); }
  }

  async function authenticate(email,password,profile) {
    if (!client) return unavailable;
    if (leaving) return "Espera a que termine el cierre de sesión.";
    if (!navigator.onLine) return "Necesitas conexión para acceder a tu cuenta.";
    try {
      const result = profile ?
        await client.auth.signUp({email,password,options:{data:{profile},emailRedirectTo:location.href.split(/[?#]/)[0]}}) :
        await client.auth.signInWithPassword({email,password});
      if(result.error?.code==="23505"||(!result.error&&!result.data)){
      if(state.failedVersion===version)throw {code:"42501"};
      state.failedVersion=version;
      state.again=true;
      return;
    }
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
  window.addEventListener("focus",()=>{if(active?.ready&&navigator.onLine&&!leaving)sync(true)});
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
    if (!entry || active.dirty || active.running || entry.dirty) return;
    if (entry.remoteTime!==active.remoteTime) sync(true);
  });
  return {connect,authenticate,logout,change,retry:()=>active?sync(true):location.reload(),
    resolve(useCloud){
      if(!active?.conflict)return;
      active.conflict=false;
      if(useCloud){
        active.dirty=false;
        active.remoteTime=null;
      }else{
        // Solo se autoriza sustituir la versión que generó el aviso.
        active.remoteTime=active.conflictVersion;
        active.base=null;
      }
      sync(true);
    },
    setup(profile) {
      if (!active || active.ready) return;
      active.ready = true;
      change(view.blank(profile));
      view.show(active.data, active.id);
    },
    badge:()=>[labels[active?.status] || labels.pending,active?.status || "pending"]
  };
})();
