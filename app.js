"use strict";
(() => {
const paths = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  clip:'<rect x="8" y="2" width="8" height="5" rx="2"/><path d="M8 4H6a2 2 0 0 0-2 2v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8.5 14l2.5 2.5 5-5"/>',
  activity:'<path d="M2 12h5l3-9 4 18 3-9h5"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  brain:'<path d="M12 5a3 3 0 0 0-6-.3q-3 .8-2.5 5a4 4 0 0 0 .3 6.5A4 4 0 0 0 12 18V5a3 3 0 0 1 6-.3q3 .8 2.5 5a4 4 0 0 1-.3 6.5A4 4 0 0 1 12 18M6 5q0 3 2 3m10-3q0 3-2 3M4 16q3 0 3-3m13 3q-3 0-3-3M9 11q3 1 3 4"/>',
  user:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
  settings:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.6 2.4 2 .9 2.3-1.1 2.2 3.6-1.9 1.8.1 2.4 2.2 1.6-1.4 4-2.6-.1-1.7 1.7-.2 2.4H9l-.5-2.4-2-1.5-2.6.2-1.6-4 2.1-1.7v-2.1L2.7 8l2.2-3.6 2.4.9 2-1z"/>',
  anchor:'<circle cx="12" cy="5" r="3"/><path d="M12 8v13m-5-10h10M2 14q2 6 10 7 8-1 10-7m-20 3v-4l4 1m12 0 4-1v4"/>',
  arrow:'<path d="m9 6 6 6-6 6"/>', left:'<path d="m15 6-6 6 6 6"/>',
  next:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  panel:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M9 4v16"/>',
  bell:'<path d="M5 10a7 7 0 1 1 14 0c0 5 3 6 2 8H3c-1-2 2-3 2-8m5 11q2 2 4 0"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v7"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  done:'<path d="m8 11 4 4 9-10m0 6a9 9 0 1 1-6-8"/>',
  chart:'<path d="M3 3v18h18M6 15l5-6 4 3 6-7"/>',
  edit:'<path d="m4 16 13-13q1-1 3 1t1 3L8 20l-5 1zM15 5l4 4"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15m-9 5v6m4-6v6"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  refresh:'<path d="M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 4a9 9 0 0 1-16 5l-2-3m0 6v-6h6"/>',
  flame:'<path d="M12 22c-9 0-11-9-5-15 0 2 1 4 2 4 3-3 4-6 3-9 10 7 12 20 0 20Z"/>',
  up:'<path d="M5 18 18 5M7 5h11v11"/>'
};
const icon = (name,size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const esc = str => String(str ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=selector=>document.querySelector(selector);
const root=$("#root"),editor=$("#editor");

Object.assign(paths,{
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
 eye:'<path d="M2 12Q12 -3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 hide:'<path d="M3 3l18 18M9 5Q17 3 22 12l-3 4M5 8l-3 4q6 9 14 6"/>',
 shield:'<path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6Z"/><path d="m8 12 3 3 5-6"/>',
 gps:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 cloud:'<path d="M7 18a5 5 0 1 1 0-10 6 6 0 0 1 12 2 4 4 0 0 1-1 8Z"/>'
});
const brand=`<div class="brand"><svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
 <path fill="currentColor" d="M21 1 1 36l20-11 20 11Z"/><path fill="#fff" fill-opacity=".45" d="M21 1v24l20 11Z"/>
 <path stroke="currentColor" stroke-width="3" fill="none" d="m9 38 12-6 12 6"/></svg>Mayner<b>Ops</b></div>`;
const btn=(act,label,cls="",symbol="")=>`<button type="button" data-act="${act}" class="${cls}">${symbol?icon(symbol,18):""}${label}</button>`;
const panel=(title,html)=>`<section class="card"><h3>${title}</h3>${html}</section>`;
const line=(left,right)=>`<div class="row"><div>${left}</div>${right}</div>`;
const options=(values,index=0)=>values.map((v,i)=>`<option value="${i}" ${index===i?"selected":""}>${esc(v)}</option>`).join("");
const crest=s=>`<span class="crest"><span>${s.id}</span><img loading="lazy" decoding="async" src="${s.logo}" alt="${s.id}"></span>`;
function externalURL(value){
  try{
    const url=new URL(value);
    if(["https:","http:"].includes(url.protocol))return esc(url.href);
  }catch{/* No se enlazan URL inválidas. */}
  return "#";
}
const reference="Datos referenciales — confirmar con la convocatoria oficial vigente";
const pages=["Hoy","Físico","Académico","Psicológico","Requisitos","Cuenta","Escuelas"];
function navLabel(i,p){
  const short=["Hoy","Físico","Estudio","Mente","Trámites","Cuenta","Escuelas"];
  return `<span class="wide">${i===6?"Escuelas / Mis progresos":p}</span><span class="narrow">${short[i]}</span>`;
}
const icons=["grid","activity","book","brain","clip","user","shield"];
const pad=n=>String(n).padStart(2,"0");
const calendar=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Guayaquil",year:"numeric",month:"2-digit",day:"2-digit"});
function getLocalDateKey(d=new Date()){
  return Number.isFinite(d.getTime())?calendar.format(d):"";
}
const now=()=>getLocalDateKey();
const dayNumber=d=>Math.floor(Date.parse(d+"T12:00:00-05:00")/86400000);
const shift=(d,n)=>getLocalDateKey(new Date(Date.parse(d+"T12:00:00-05:00")+n*86400000));
const fmt=d=>new Date(d+"T12:00:00-05:00").toLocaleDateString("es-EC",{timeZone:"America/Guayaquil",weekday:"long",day:"numeric",month:"long"});
const isDay=d=>typeof d==="string" && /^\d{4}-\d\d-\d\d$/.test(d) && shift(d,0)===d;
const clock=n=>pad(Math.floor(n/60))+":"+pad(n%60);
const seconds=s=>/^\d{1,5}:[0-5]\d$/.test(s)?Number(s.split(":")[0])*60+Number(s.slice(-2)):0;
const uuid=()=>crypto.randomUUID();
let account,showAll=false,data,owner,school,page=0,today,metric=0,topics,plan,reviews,promptId,tracker,timer;
let tracking=false;
let filters={search:"",subject:0,state:0};
function toast(text,undo){
  clearTimeout(timer);
  $("#toast").textContent=text;
  if(undo){
    const b=document.createElement("button"); b.textContent="Deshacer";
    b.onclick=()=>{undo();commit("Cambio deshecho")};
    $("#toast").append(b);
  }
  timer=setTimeout(()=>$("#toast").replaceChildren(),undo?5000:4100);
}
function loadLogos(){
  document.querySelectorAll(".crest img:not(.loaded)").forEach(img=>{
    img.onerror=()=>img.remove();
    img.onload=()=>{
      if(img.naturalWidth>1){
        img.classList.add("loaded");
        img.previousElementSibling.hidden=true;
      }
    };
    if(img.complete)img.onload();
  });
}
function clear(){
  stopGPS();
  editor.close();
  editor.replaceChildren();
  editor.onsubmit=null;
  clearTimeout(timer);
  $("#toast").textContent="";
  stopActivity();
  account=data=owner=school=today=topics=plan=reviews=promptId=undefined;
  filters={search:"",subject:0,state:0};
  page=metric=0;tracking=false;
  document.documentElement.dataset.force="neutral";
  root.replaceChildren();
  window.scrollTo(0,0);
}
function loading(){
  root.innerHTML='<div class="loading" role="status">Sincronizando…<i></i><i></i><i></i></div>';
}
function failure(message){
  root.innerHTML=`<main class="loading">${esc(message)}${btn("sync","Reintentar","primary")}${btn("logout","Cerrar sesión")}</main>`;
}
function status(label,kind){
  const badge=$("#sync");
  if(badge){
    badge.dataset.state=kind;
    badge.innerHTML=icon(kind==="error"?"refresh":"cloud",16)+label;
  }
}
function validProfile(p){
  return p && typeof p.fullName==="string" && !!p.fullName.trim() &&
    Object.hasOwn(escuelas,p.schoolId) && typeof p.specialty==="string" &&
    (p.schoolId==="ESMENA"?["Cubierta","Máquinas"].includes(p.specialty):!p.specialty);
}
function blank(profile){
  const e=newEnrollment(profile);
  return {schemaVersion:2,account:{fullName:profile.fullName,createdAt:e.addedAt},
    activeEnrollmentId:e.enrollmentId,enrollments:{[e.enrollmentId]:e},clientUpdatedAt:e.addedAt};
}
function validEntry(d){
  const map=(v,test)=>v && Object.getPrototypeOf(v)===Object.prototype && Object.entries(v).every(([k,x])=>test(k,x));
  const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=10000000;
  try{
    // Campos opcionales de respaldos anteriores.
    if(!map(d.studyTimes??{},(i,v)=>/^[0-7]$/.test(i)&&timeValid(v.start)&&
      Number.isInteger(v.minutes)&&v.minutes>=1&&v.minutes<=240))return false;
    if(!map(d.mixedQuizzes??{},(day,entries)=>isDay(day)&&map(entries,(key,v)=>
      (key===d.enrollmentId||Object.hasOwn(escuelas,key.split("-")[0]))&&Number.isFinite(Date.parse(v.completedAt))&&
      Array.isArray(v.topics)&&v.topics.length>0&&v.topics.every(id=>typeof id==="string"))))return false;
    if(!map(d.practiceDays??{},(day,ids)=>isDay(day)&&Array.isArray(ids)&&ids.every(id=>typeof id==="string")))return false;
    return validProfile(d.profile) && Number.isFinite(Date.parse(d.clientUpdatedAt)) &&
      d.physicalTargets.length===6 && d.physicalTargets.every(positive) &&
      d.physicalLogs.every(r=>isDay(r.date)&&typeof r.id==="string"&&Number.isInteger(r.type)&&!!pruebas[r.type]&&positive(r.value)&&
        (r.durationSec===null||positive(r.durationSec))&&typeof r.notes==="string") &&
      d.habits.definitions.length===6 && d.habits.definitions.every(h=>typeof h==="string"&&h.trim()) &&
      map(d.habits.checks,(k,v)=>isDay(k)&&v.every(i=>Number.isInteger(i)&&i>=0&&i<6)&&new Set(v).size===v.length) &&
      map(d.requirements,(k,v)=>(k==="items"||Object.hasOwn(escuelas,k))&&v.every(r=>typeof r.text==="string"&&typeof r.done==="boolean"&&typeof r.group==="string")) &&
      map(d.psychLogs,(k,v)=>isDay(k)&&typeof v.done==="boolean"&&typeof v.note==="string"&&Number.isInteger(v.promptId)&&!!DATOS.psicologicos[v.promptId]) &&
      map(d.academicProgress,(k,v)=>isDay(v.studiedAt)&&v.reviewHistory.every(isDay)&&v.reviewStage===v.reviewHistory.length+1&&
        v.reviewStage<=4&&(v.reviewStage===4?v.nextReviewDate===null:isDay(v.nextReviewDate)));
  }catch{return false}
}

// El filtro nunca aplica un tema al registro. Solo el perfil autenticado lo activa.
function picker(container,profile){
  const current=profile && escuelas[profile.schoolId];
  let selection=current;
  container.innerHTML=`<div class="pair"><label>Fuerza<select id="force">${options(fuerzas,current?.f)}</select></label>
    <label>Categoría<select id="category">${options(["Todas","Oficial","Tropa"])}</select></label></div>
    <h4>Escuela de formación</h4><div id="schools"></div><div id="track"></div>`;
  const force=$("#force"),category=$("#category");
  function paint(){
    const list=Object.values(escuelas).filter(s=>s.f===+force.value && (!+category.value||s.categoria===category.selectedOptions[0].text));
    $("#schools").innerHTML=list.map(s=>`<button type="button" data-id="${s.id}" aria-pressed="${s===selection}">
      ${crest(s)}<span><strong>${s.id}</strong> <span class="chip">${s.categoria}</span><small>${s.nombre}</small></span>
      ${s===selection?icon("done",17):""}</button>`).join("");
    $("#track").innerHTML=selection?.id==="ESMENA"?`<label>Especialidad<select id="specialty">${options(["Cubierta","Máquinas"],profile?.specialty==="Máquinas"?1:0)}</select></label>`:"";
    loadLogos();
  }
  force.onchange=category.onchange=()=>{selection=null;paint()};
  $("#schools").onclick=e=>{
    const card=e.target.closest("[data-id]");
    if(card){selection=escuelas[card.dataset.id];paint()}
  };
  paint();
  return fullName=>selection && {fullName,forceId:forceIds[selection.f],category:selection.categoria,schoolId:selection.id,
    specialty:$("#specialty")?.selectedOptions[0].text||"",createdAt:profile?.createdAt||new Date().toISOString()};
}
const fullInput=name=>`<label>Nombre y apellido<input name="full" required maxlength="80" autocomplete="name" value="${esc(name)}" placeholder="Tu nombre completo"></label>`;
function login(message="",create=false){
  clear();
  root.append($("#access").content.cloneNode(true));
  $(".brandSlot").innerHTML=brand+btn("help","? Ayuda","help");
  $("#benefits").innerHTML=["Mide tu progreso físico","Planifica tus estudios","Refuerza tus hábitos"].map((t,i)=>`<li>${icon(["activity","book","done"][i],19)}${t}</li>`).join("");
  const form=$("#auth");
  const tabs=document.querySelectorAll(".tabs button");
  tabs.forEach((b,i)=>{
    b.setAttribute("aria-pressed",String(!!i===create));
    b.onclick=()=>login("",!!i);
  });
  form.innerHTML=`<h2>${create?"Crea tu cuenta":"Bienvenido de nuevo"}</h2>
    <p>${create?"Paso 1 de 2 · Datos personales":"Ingresa para continuar con tu preparación."}</p>
    <div id="identity">${create?fullInput(""):""}
    <label for="email">Correo electrónico</label>
    <div class="field">${icon("mail")}<input id="email" type="email" required maxlength="254" autocomplete="email" placeholder="tu@correo.com"></div>
    <label for="pass">Contraseña</label>
    <div class="field">${icon("lock")}<input id="pass" type="password" autocomplete="${create?"new":"current"}-password" required minlength="6" placeholder="${create?"Mínimo 6 caracteres":"Ingresa tu contraseña"}">
      <button id="eye" type="button" aria-label="Mostrar contraseña">${icon("eye")}</button></div></div>
    <div id="choice" hidden></div><p class="validation" role="alert">${esc(message)}</p>
    <button class="primary" id="enter">${create?"Continuar":"Iniciar sesión"} ${icon("next")}</button>
    <button id="back" type="button" hidden>Volver</button>
    <div class="secure">${icon("shield",17)} Acceso seguro y progreso en la nube</div>`;
  if(message&&/Supabase|conexión|solicitud/.test(message))form.insertAdjacentHTML("beforeend",btn("reload","Reintentar"));
  const pass=$("#pass"),email=$("#email"),error=$(".validation"),submit=$("#enter");
  let selected;
  $("#eye").onclick=e=>{
    const show=pass.type==="password";
    pass.type=show?"text":"password";
    e.currentTarget.setAttribute("aria-label",show?"Ocultar contraseña":"Mostrar contraseña");
    e.currentTarget.innerHTML=icon(show?"hide":"eye");
  };
  function step(second){
    $("#identity").hidden=second;
    $("#back").hidden=!second;
    $("#choice").hidden=!second;
    $("#auth p").textContent=second?"Paso 2 de 2 · Elige tu escuela":"Paso 1 de 2 · Datos personales";
    submit.innerHTML=(second?"Crear cuenta":"Continuar")+icon("next");
    error.textContent="";
    window.scrollTo(0,0);
  }
  $("#back").onclick=()=>step(false);
  form.oninput=()=>error.textContent="";
  form.onsubmit=async e=>{
    e.preventDefault();
    const full=form.elements.full?.value.trim();
    if(create&&!/\S\s+\S/.test(full))return error.textContent="Escribe tu nombre y apellido.";
    if(!email.validity.valid)return error.textContent="Escribe un correo electrónico válido.";
    if(pass.value.length<6)return error.textContent="La contraseña debe tener al menos 6 caracteres.";
    if(create && $("#choice").hidden){
      selected=picker($("#choice"));
      return step(true);
    }
    const profile=create?selected(full):null;
    if(create&&!profile)return error.textContent="Selecciona una escuela para continuar.";
    submit.disabled=true;
    form.setAttribute("aria-busy","true");
    tabs.forEach(t=>t.disabled=true);
    const feedback=await cloud.authenticate(email.value.trim(),pass.value,profile);
    if(feedback && create)step(false);
    error.textContent=feedback||"";
    tabs.forEach(t=>t.disabled=false);
    form.removeAttribute("aria-busy");
    submit.disabled=false;
  };
}
function setup(){
  root.innerHTML=`<main class="loading"><form class="card" id="setup"><h2>Completa tu perfil</h2>${fullInput("")}<div id="choice"></div><button class="primary">Guardar perfil</button>${btn("logout","Cerrar sesión")}</form></main>`;
  const selected=picker($("#choice"));
  $("#setup").onsubmit=e=>{
    e.preventDefault();
    const p=selected(e.target.full.value.trim());
    if(!validProfile(p))return toast("Completa tu nombre y elige una escuela.");
    cloud.setup(p);
  };
}

// El calendario usa días locales. Los identificadores de temas son estables entre escuelas.
const progress=t=>data.academicProgress[t.id];
const reviewed=t=>progress(t)?.reviewHistory.includes(today);
const completed=t=>progress(t)?.studiedAt===today||reviewed(t)||!!data.practiceDays?.[today]?.includes(t.id);
const due=t=>!!progress(t)?.nextReviewDate && progress(t).nextReviewDate<=today;
const topicStatus=t=>!progress(t)?"Pendiente":due(t)?"Refuerzo hoy":progress(t).reviewStage===4?"Dominado":"Estudiado";
const quizKey=()=>data.enrollmentId;
const quizDone=()=>{
  const entries=data.mixedQuizzes?.[today];
  return !!(entries?.[quizKey()]||entries?.[school.id+(data.specialty?"-"+data.specialty:"")]);
};
const slotFor=i=>{
  const [start,minutes]=horarioBase[i===7?7:school.prioridad.indexOf(i)];
  return data.studyTimes?.[i]||{start,minutes};
};
const timeValid=v=>typeof v==="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const minuteOfDay=time=>Number(time.slice(0,2))*60+Number(time.slice(-2));
function timeLabel(total){
  const days=Math.floor(total/1440);
  return pad(Math.floor(total/60)%24)+":"+pad(total%60)+(days?" (+"+days+(days===1?" día)":" días)"):"");
}
function schedule(){
  const n=dayNumber(today);
  promptId=n%DATOS.psicologicos.length;
  topics=syllabus(school,data.specialty);
  // Reconstruir la cola al principio del día mantiene estables los temas del quiz
  // aunque se estudien varios temas extra o se recargue la página.
  plan=school.prioridad.map(m=>{
    const list=topics.filter(t=>t.m===m);
    const next=list.find(t=>!progress(t)||progress(t).studiedAt===today);
    if(next)return {...next,kind:"Nuevo"};
    const review=list.find(t=>due(t)||reviewed(t));
    return {...(review||list[n%list.length]),kind:"Refuerzo",practice:!review};
  });
  plan.sort((a,b)=>slotFor(a.m).start.localeCompare(slotFor(b.m).start));
  data.dailySchedule[today]??=plan.map(t=>t.id);
  const ids=data.dailySchedule[today];
  if(Array.isArray(ids))plan=plan.map(t=>{
    const fixed=topics.find(x=>x.m===t.m&&ids.includes(x.id));
    return fixed&&fixed.id!==t.id?{...fixed,kind:"Refuerzo",practice:!!progress(fixed)&&!due(fixed)}:t;
  });
  reviews=topics.filter(t=>(due(t)||reviewed(t))&&!plan.some(p=>p.id===t.id));
}
function completeBlock(t){
  if(!t||completed(t))return;
  if(t.practice){
    // La práctica libre no adelanta las fechas de repaso.
    data.practiceDays??={};
    (data.practiceDays[today]??=[]).push(t.id);
    toast("Práctica completada");
  }else learn(t);
  commit();
}
function academicScore(){
  const tasks=plan.concat(reviews);
  return [tasks.filter(completed).length+Number(quizDone()),tasks.length+1];
}
function quizPrompt(t){
  const tasks=t?[t]:plan.concat(reviews);
  const syllabus=tasks.map(v=>"- "+materias[v.m]+" · "+v.title+" · "+v.subtopics.join(", ")+" ("+
    (v.kind||((due(v)||reviewed(v))?"Refuerzo":progress(v)?"Estudiado":"Nuevo"))+")").join("\n");
  const request=t?"Prepara un quiz interactivo de 5 a 10 preguntas sobre el tema indicado.":
    "Prepara un examen mixto de "+Math.max(10,tasks.length)+" preguntas. Intercala las materias sin agruparlas. Incluye al menos una pregunta de cada tema y de cada refuerzo de esta lista.";
  return [request,"Soy aspirante a "+school.id+" "+data.specialty+" ("+school.categoria+", Ecuador). Nivel de bachillerato, con dificultad progresiva y ejercicios de aplicación para los refuerzos.",
    syllabus,"Si solicito JSON devuelve solo un arreglo como este (answer empieza en 0): "+template,"Formula una pregunta por turno, con cuatro opciones y una sola respuesta correcta. Espera mi respuesta antes de continuar. Al final da mi puntuación, la corrección explicada de cada pregunta y recomendaciones por materia."].join("\n");
}
function learn(t){
  const v=progress(t);
  if(!v){
    data.academicProgress[t.id]={status:"Estudiado",studiedAt:today,reviewStage:1,nextReviewDate:shift(today,3),reviewHistory:[]};
  }else if(due(t)){
    v.reviewHistory.push(today);
    v.reviewStage++;
    v.status=v.reviewStage===4?"Dominado":"Estudiado";
    v.nextReviewDate=v.reviewStage===4?null:shift(today,v.reviewStage===2?7:14);
  }
  toast(progress(t).nextReviewDate?"Próximo repaso el "+fmt(progress(t).nextReviewDate):"Tema dominado");
}
function pct(value,total){
  if(!(total>0)||!Number.isFinite(total)||!Number.isFinite(value)||value<0)return 0;
  return value>=total?100:Math.min(99.9,+(100*value/total).toFixed(1));
}
function bar(value,total){
  const p=pct(value,total);
  return `<div class="meter ${p===100?"ok":""}"><div class="rail"><i style="width:${p}%"></i></div>${p}%</div>`;
}
function ring(p){
  return `<span class="ring ${p===100?"ok":""}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="34" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-p}"/></svg>${p}%</span>`;
}
const training=["Carrera 3,000 m","Intervalos","Fuerza / Barras","Natación","Movilidad / Descanso"];
const weekday=d=>(dayNumber(d)+3)%7;
const workout=(v,d)=>v.trainingPlan[weekday(d)]??[0,2,1,3,2,0,4][weekday(d)];
function streak(v=data){
  const lessons=Object.keys(v.psychLogs).filter(d=>v.psychLogs[d].done);
  const quizzes=Object.keys(v.mixedQuizzes||{}).filter(d=>Object.keys(v.mixedQuizzes[d]).length);
  const days=[...new Set([...lessons,...quizzes,...v.physicalLogs.map(r=>r.date)])].filter(d=>d<=today).sort();
  let count=0,best=0,prev;
  function linked(a,b){
    if(!a)return false;
    const gap=Math.min(7,dayNumber(b)-dayNumber(a)-1);
    for(let i=1;i<=gap;i++)if(workout(v,shift(a,i))!==4)return false;
    return true;
  }
  for(const d of days){
    count=linked(prev,d)?count+1:1;
    best=Math.max(best,count);
    prev=d;
  }
  return [linked(prev,today)?count:0,best];
}
const checks=()=>data.habits.checks[today]||[];
function habits(edit=false){
  let day=checks().length===6?today:shift(today,-1),count=0;
  while(data.habits.checks[day]?.length===6){
    count++;day=shift(day,-1);
  }
  return panel("Hábitos de hoy",`<small>Racha de hábitos completos · ${count} días</small>`+data.habits.definitions.map((text,i)=>{
    const checked=checks().includes(i);
    return line(btn("habit:"+i,esc(text),checked?"habit ok":"habit",checked?"done":"plus"),
      edit?btn("rename:"+i,"Editar","","edit"):"");
  }).join(""));
}
function home(){
  const [current,best]=streak(),lessonDone=data.psychLogs[today]?.done;
  const trained=data.physicalLogs.some(r=>r.date===today);
  const ratios=[+trained*100,pct(...academicScore()),+!!lessonDone*100,pct(checks().length,6)];
  return countdown()+`<div class="rings">${ratios.map((p,i)=>btn("go:"+(i===3?5:i+1),ring(p)+["Físico","Académico","Psicológico","Hábitos"][i],"stat")).join("")}</div>
    <div class="columns"><div>${panel("Plan de hoy",
    line((trained?"Registrado · ":"Hoy · ")+training[workout(data,today)],btn("record","Registrar","primary","plus"))+
    line(DATOS.psicologicos[promptId][0],btn("go:3",lessonDone?"Lección hecha":"Iniciar lección",lessonDone?"ok":"","brain")))}
    ${agenda(true)}</div><div>${panel("Racha de disciplina",`<div class="streak">${icon("flame",32)} ${current} ${current===1?"día":"días"}</div>
    <p>Mejor racha · ${best} días</p><small>Suma con una marca, lección o quiz mixto. El descanso planificado protege tu racha.</small>`)}${habits()}</div></div>`;
}
function topicInfo(t){
  return `<small>${t.subtopics.join(" · ")}</small><small>Prioridad ${t.priority} · ${t.sourceStatus==="oficial_verificado"?"Oficial":"Referencial"} · ${t.sourceRef}</small>`;
}
function topicCard(t){
  const entry=progress(t);
  return `<article><b>${materias[t.m]}</b><h4>${t.title}</h4>${topicInfo(t)}
    ${entry?`<p>${topicStatus(t)} · ${entry.reviewHistory.length}/3 repasos ${entry.nextReviewDate?"· "+entry.nextReviewDate:""}</p>`:""}
    <div class="actions">${btn("copy:"+t.id,"Copiar prompt de cuestionario","","copy")}
    ${!entry||due(t)?btn("learn:"+t.id,entry?"Reforzado":"Estudiado","primary","check"):completed(t)?'<span class="ok">Completado hoy</span>':""}</div></article>`;
}
function progressSummary(){
  const main=plan.filter(completed).length;
  const extra=reviews.filter(completed).length;
  return `<div class="dailySummary"><strong>Progreso académico de hoy</strong>
    <p>${main} de 7 materias + quiz mixto ${quizDone()?"completado":"pendiente"}</p>
    ${bar(...academicScore())}
    <small>${extra} de ${reviews.length} refuerzos adicionales · El quiz cuenta como un bloque.</small></div>`;
}
function studyBlock(t,idx){
  const review=idx!==undefined,slot=slotFor(review?7:t.m);
  const begin=minuteOfDay(slot.start)+(review?idx*slot.minutes:0);
  const done=completed(t);
  return `<article class="studyBlock ${done?"finished":""}">
    <div class="slotTime"><time>${timeLabel(begin)}</time><small>${slot.minutes} min</small></div>
    <div class="slotTopic"><b>${materias[t.m]}</b> <span class="chip">${t.kind||"Refuerzo"}</span>
      <h4>${t.title}</h4>${topicInfo(t)}${t.practice?"<small>Práctica complementaria sin adelantar repasos</small>":""}</div>
    <div class="actions">${btn("pomo","Pomodoro")}${btn("doubt:"+t.id,"Añadir a dudas")}${btn("copy:"+t.id,"Copiar prompt de quiz","","copy")}
      ${done?`<span class="ok">${icon("done",17)} Completado</span>`:btn("block:"+t.id,"Completado","primary","check")}</div>
  </article>`;
}
function dayBlocks(){
  const groups=["Mañana","Tarde","Noche"];
  return groups.map((group,i)=>{
    const entries=plan.filter(t=>{
      const h=+slotFor(t.m).start.slice(0,2);
      return i===(h<12?0:h<18?1:2);
    });
    return entries.length?`<h4 class="period">${group}</h4>`+entries.map(t=>studyBlock(t)).join(""):"";
  }).join("")+
    `<h4 class="period">Refuerzo del día ${tip("reviews")}</h4>`+
    (reviews.map((t,i)=>studyBlock(t,i)).join("")||
     "<small>Sin repasos adicionales pendientes. Los intervalos son de 3, 7 y 14 días desde cada sesión.</small>");
}
function mixedCard(){
  const history=Object.entries(data.mixedQuizzes||{}).sort(([a],[b])=>b.localeCompare(a))
    .flatMap(([day,entries])=>Object.entries(entries).map(([key,quiz])=>
      line(esc(day)+" · "+esc(key===data.enrollmentId?data.label:key.replace("-"," ")),quiz.topics.length+" temas")));
  return `<section class="card mixed"><h3>Cuestionario mixto del día</h3>
    <p>${plan.length+reviews.length} temas de hoy intercalados. Pega el prompt en tu IA y marca el quiz al terminar.</p>
    <div class="actions">${btn("mixCopy","Copiar prompt de quiz mixto","","copy")}
      ${quizDone()?`<span class="ok">${icon("done",18)} Quiz mixto completado</span>`:btn("mixDone","Quiz mixto completado","primary","done")}</div>
    ${history.length?`<details><summary>Historial de quizzes · ${history.length}</summary>${history.join("")}</details>`:""}</section>`;
}
function agenda(compact=false){
  const title="Horario académico de hoy";
  if(compact){
    const next=plan.find(t=>!completed(t));
    const pending=reviews.findIndex(t=>!completed(t));
    const suggested=next?studyBlock(next):pending>=0?studyBlock(reviews[pending],pending):
      quizDone()?'<p class="ok">Plan académico completado</p>':"<p>Solo falta el quiz mixto.</p>";
    return panel(title,progressSummary()+
      `<div class="compact">${suggested}</div>`+btn("go:2","Abrir horario y quizzes","","next"));
  }
  return panel(title,progressSummary()+btn("extra","Estudiar un tema extra","","plus")+
    $("#scheduleEditor").innerHTML+mixedCard()+`<div id="dayBlocks">${dayBlocks()}</div>`);
}
function bindSchedule(){
  const fields=$(".timeFields");
  if(!fields)return;
  fields.innerHTML=[...school.prioridad,7].map(i=>{
    const slot=slotFor(i);
    return `<div class="timeRow"><strong>${materias[i]||"Refuerzo del día"}</strong>
      <label>Inicio<input type="time" data-slot="${i}" value="${slot.start}" required></label>
      <label>Minutos<input type="number" inputmode="numeric" min="1" max="240" data-slot="${i}" value="${slot.minutes}" required></label></div>`;
  }).join("");
  fields.oninput=e=>{
    const input=e.target;
    if(!input.validity.valid){
      fields.nextElementSibling.textContent="Indica una hora válida y entre 1 y 240 minutos.";
      return;
    }
    const i=Number(input.dataset.slot),slot={...slotFor(i)};
    if(input.type==="time")slot.start=input.value;
    else slot.minutes=Number(input.value);
    data.studyTimes??={};
    data.studyTimes[i]=slot;
    cloud.change(account);
    schedule();
    $("#dayBlocks").innerHTML=dayBlocks();
    const periods=plan.map(t=>slotFor(t.m));
    if(reviews.length)periods.push({...slotFor(7),minutes:slotFor(7).minutes*reviews.length});
    periods.sort((a,b)=>a.start.localeCompare(b.start));
    const overlap=periods.some((s,j)=>j>0&&minuteOfDay(s.start)<minuteOfDay(periods[j-1].start)+periods[j-1].minutes);
    fields.nextElementSibling.textContent=overlap?"Algunos bloques coinciden. Ajusta la hora de inicio o los minutos.":"";
  };
}
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function results(){
  const states=["Todos","Pendiente","Refuerzo hoy","Estudiado","Dominado"];
  const filtered=topics.filter(t=>(!filters.subject||filters.subject===t.m+1||filters.subject===8&&t.title.startsWith("Cálculo"))&&(!filters.priority||prioridades[filters.priority]===t.priority)&&
    (!filters.state||states[filters.state]===topicStatus(t))&&normalize(t.title+" "+t.subtopics.join(" ")).includes(normalize(filters.search)));
  return school.prioridad.map(m=>{
    const list=filtered.filter(t=>t.m===m),all=topics.filter(t=>t.m===m);
    if(!list.length)return "";
    return `<details ${filters.search||filters.subject||filters.state||filters.priority?"open":""}><summary>${materias[m]} · ${list.length}
      ${bar(all.filter(progress).length,all.length)}</summary>${list.map(topicCard).join("")}</details>`;
  }).join("")||"<p>No hay temas con estos filtros.</p>";
}
function academic(){
  const scope=school.id==="ESMIL"?
    "Materias oficiales · Prospecto 2025, p. 18: Inglés, Matemáticas, Historia y Realidad Nacional, Lenguaje y Comunicación, Física y Trigonometría. Esta última se trabaja dentro de Matemáticas. Química y Razonamiento son refuerzos adicionales.":
    "Plan referencial de MaynerOps para "+school.id+". El contenido del examen está pendiente de verificación.";
  return quizPanel()+agenda()+doubts()+'<div id="catalog">'+panel("Temario por prioridad",`<p>${scope}</p><small>Las prioridades y los subtemas son sugerencias de práctica. Cálculo · ${school.categoria==="Oficial"?"Media":"Baja / Refuerzo"}.</small>
    <input type="search" id="search" aria-label="Buscar tema" placeholder="Buscar tema" value="${esc(filters.search)}">
    <div class="pair"><label>Materia<select id="subject">${options(["Todas",...materias,"Cálculo"],filters.subject)}</select></label>
    <label>Estado<select id="state">${options(["Todos","Pendiente","Refuerzo hoy","Estudiado","Dominado"],filters.state)}</select></label></div>
    <label>Prioridad<select id="priority">${options(prioridades,filters.priority)}</select></label><div id="results">${results()}</div>`)+"</div>";
}
function psychEntry(){
  return data.psychLogs[today]??={done:false,promptId,note:"",doneAt:null};
}
function psychological(){
  const entry=data.psychLogs[today],lesson=DATOS.psicologicos[promptId];
  return panel("Atención y concentración",`<p>Encuentra el símbolo diferente. Acierto +1 · error −1. Mejor puntaje: ${data.attentionBestScore}</p>${btn("attention","Practicar 60 s","primary")}`)+panel(lesson[0],`<ol class="steps"><li>Revisa el prompt de hoy.</li><li>Pulsa «Copiar prompt».</li>
    <li>Pégalo en ChatGPT o Gemini y resuélvelo.</li><li>Pulsa «Lección hecha».</li></ol>
    <blockquote>${lesson[1]}</blockquote>${btn("psy","Copiar prompt","","copy")}
    <label>Nota personal (opcional)<textarea maxlength="3000" id="note">${esc(entry?.note)}</textarea></label>
    ${btn("lesson","Lección hecha",entry?.done?"ok":"primary","done")}`)+
    panel("Historial de lecciones",Object.entries(data.psychLogs).filter(([,v])=>v.done).sort(([a],[b])=>b.localeCompare(a))
      .map(([d,v])=>line(d+" · "+DATOS.psicologicos[v.promptId][0],esc(v.note)||icon("done"))).join("")||"Tu primera lección completada aparecerá aquí.");
}
function requirements(){
  return data.requirements.items??=Object.entries(school.requisitos).flatMap(([group,list])=>
    list.map((text,i)=>({id:"req-"+group+"-"+i,group,text,done:false,note:""})));
}
function checklist(){
  if(tracking)return intakeTabs()+documentsView();
  const req=requirements();
  return intakeTabs()+panel(school.nombre,`<p>${school.perfil}</p><p>${reference}</p>
    <a target="_blank" rel="noopener noreferrer" href="${externalURL(school.url)}">Consultar portal oficial ↗</a>${bar(req.filter(r=>r.done).length,req.length)}
    ${btn("edit","Añadir requisito","primary","plus")}`)+
    [...new Set(req.map(r=>r.group))].map(g=>panel(esc(g),req.map((r,i)=>r.group===g?
      line(btn("req:"+i,esc(r.text),"habit "+(r.done?"ok":""),r.done?"done":"plus")+
      (r.note?`<p>${esc(r.note)}</p>`:""),btn("edit:"+i,"Editar","","edit")):"").join(""))).join("");
}
// Las etapas, los documentos y las notas se conservan por escuela.
function admission(){
  return {stages:data.processTimeline,documents:data.documents,medical:data.medicalChecklist,
    dayD:data.dayDChecklist,updates:data.convocatoriaNotes};
}
function intakeTabs(){
  return `<div class="tabs intake">
    <button type="button" data-act="tab:0" aria-pressed="${!tracking}">Requisitos</button>
    <button type="button" data-act="tab:1" aria-pressed="${tracking}">Documentos y Seguimiento</button>
  </div>`;
}
function stepsHTML(){
  const a=admission();
  return panel("Seguimiento del proceso de ingreso",`<p>${school.id} · ${fuerzas[school.f]} ${esc(data.specialty)}</p>
    <small>Orden orientativo. Ajusta los estados según la comunicación de tu escuela.</small>
    <div class="timeline">${a.stages.map((s,i)=>`<article data-progress="${s.status}">
      <h4>${i+1}. ${etapasIngreso[i]}</h4>
      <div class="pair"><label>Estado<select data-stage="${i}" name="status">${options(estadosIngreso,s.status)}</select></label>
      <label>Fecha<input type="date" name="date" data-stage="${i}" value="${esc(s.date)}"></label></div>
      <label>Nota (opcional)<input type="text" name="note" maxlength="600" data-stage="${i}" value="${esc(s.note)}"></label>
    </article>`).join("")}</div>`);
}
function documentLibrary(){
  const files=linkedFiles(data.schoolId);
  const groups={convocatoria:"Convocatoria",lineamientos:"Lineamientos",requisitos:"Requisitos",fisico:"Físico",medico:"Médico",academico:"Académico"};
  return panel("Lineamientos y Documentos Oficiales",`<p>${school.id} · Consulta la edición. Ningún documento histórico acredita vigencia.</p><div class="archive">`+
    Object.entries(groups).map(([key,title])=>{
      const list=files.filter(f=>f.category===key);
      if(!list.length)return "";
      return `<h4>${title}</h4>`+list.map(f=>`<article><b>${esc(f.title)}</b>
        <span class="chip">${f.origin==="oficial_descargado"?"Oficial":"Guía recopilatoria"}</span>
        <small>${esc(f.edition)} · ${esc(f.verifiedNote)}</small>
        <details><summary>Resumen y fuente</summary><p>${esc(f.extractedSummary)}</p>
        <a target="_blank" rel="noopener noreferrer" href="${externalURL(f.sourceUrl)}">Fuente institucional ↗</a></details>
        <div class="actions">${btn("pdf:"+files.indexOf(f),"Ver aquí")}${pdfLinks(f)}</div>
        </article>`).join("");
    }).join("")+"</div>");
}
function pdfLinks(f){
  return `<a href="${f.path}" target="_blank" rel="noopener noreferrer">Abrir PDF</a><a href="${f.path}" download>Descargar</a>`;
}
function expiration(doc){
  if(!doc.expiry)return "";
  const days=dayNumber(doc.expiry)-dayNumber(today);
  return `<small class="${days<=7?"danger":days<=15?"warning":""}">${days<0?"Venció el":days===0?"Vence hoy ·":"Vence el"} ${doc.expiry}</small>`;
}
function dayDView(){
  const warnings=data.documents.filter(d=>d.expiry&&dayNumber(d.expiry)-dayNumber(today)<=15)
    .map(d=>`<b>${esc(d.text)}</b>${expiration(d)}`).join("");
  return panel("Día D",warnings+listHTML("dayD")+btn("dayEdit","Añadir elemento","","plus"));
}
function listHTML(key){
  const items=admission()[key];
  return bar(items.filter(item=>item.done).length,items.length)+items.map((r,i)=>
    line(btn(key+":"+i,esc(r.text),"habit "+(r.done?"ok":""),r.done?"done":"plus")+expiration(r),
      key==="documents"?`<div class="actions">${btn("custom:"+i,"Editar","","edit")}${r.custom?btn("discard:"+i,"Eliminar","danger"):""}</div>`:key==="dayD"?btn("dayEdit:"+i,"Editar","","edit"):"")).join("");
}
function documentsView(){
  const a=admission(),medicalGroup=Object.keys(school.requisitos).at(-1);
  const warnings=requirements().filter(r=>r.group===medicalGroup);
  return documentLibrary()+`<div class="admissions">${stepsHTML()}${dayDView()}
    ${panel("Documentos importantes · "+school.id+tip("expiry"),
      `<small>Comprueba qué documentos y formatos exige tu convocatoria.</small>${listHTML("documents")}
       ${btn("custom","Añadir documento","","plus")}`)}
    ${panel("Ficha médica y causales inhabilitantes",`<p>Información referencial — confirmar siempre con la convocatoria oficial vigente</p>
      <small>Registra la preparación, sin anotar diagnósticos ni resultados clínicos. El estado de la ficha se actualiza en la etapa 5.</small>
      ${listHTML("medical")}
      <h4>Posibles causas de inhabilitación</h4><ul class="warnings">${warnings.map(r=>`<li>${esc(r.text)}</li>`).join("")}</ul>
      <small>La evaluación individual corresponde al equipo médico de la institución.</small>`)}
    ${panel("Actualizaciones y notas de convocatoria",`<a target="_blank" rel="noopener noreferrer" href="${externalURL(school.url)}">Consultar portal oficial ↗</a>
      <label>Fechas, enlaces y anuncios<textarea id="updates" maxlength="5000" placeholder="Escribe las novedades de tu proceso…">${esc(a.updates)}</textarea></label>`)}
    </div>`;
}
function bindAdmissions(){
  const host=$(".admissions");
  if(!host)return;
  host.oninput=event=>{
    const input=event.target, a=admission();
    if(input.id==="updates")data.convocatoriaNotes=input.value;
    else if(input.dataset.stage!==undefined){
      const stage=a.stages[Number(input.dataset.stage)];
      if(input.name==="status"){
        stage.status=Number(input.value);
        input.closest("article").dataset.progress=stage.status;
      }else if(input.name==="date"){
        if(!input.validity.valid||input.value&&!isDay(input.value))return;
        stage.date=input.value;
      }else stage.note=input.value;
    }else return;
    cloud.change(account);
  };
}
function personal(){
  const days=Array.from({length:14},(_,i)=>shift(today,i-13));
  return panel("Cuenta y ajustes",`<p>${esc(account.account.fullName)} · ${school.id} ${data.specialty}</p>
    <div class="actions">${btn("profile","Editar perfil","primary","edit")}${btn("date","Fecha objetivo")}${btn("logout","Cerrar sesión","","left")}</div>`)+
    enrollmentCards()+habits(true)+panel("Últimos 14 días",`<div class="history">${days.map(d=>{
      const n=data.habits.checks[d]?.length||0;
      return `<div class="${n===6?"ok":""}"><small>${d.slice(8)}/${d.slice(5,7)}</small>${n}/6</div>`;
    }).join("")}</div>`)+panel("Respaldo personal "+tip("backup"),`<p>La nube sincroniza tu progreso. Si lo deseas, conserva una copia privada.</p>
    <div class="actions">${btn("export","Exportar respaldo (JSON)")}${btn("import","Importar respaldo (JSON)")}</div>`);
}

// Marcas físicas. El valor de la prueba de 3000 m se conserva en segundos enteros.
const unitValue=(n,i)=>i===1?clock(n):n+" "+unidades[i];
function score(i,v=data){
  const values=v.physicalLogs.filter(r=>r.type===i).map(r=>r.value);
  const best=values.length?values.reduce((a,b)=>i===1?Math.min(a,b):Math.max(a,b)):0;
  const target=v.physicalTargets[i],delta=i===1?best-target:target-best;
  const done=best>0&&delta<=0;
  const pair=i===1&&best?[target,best]:[best,target];
  return {best,target,done,pair,message:done?"Meta alcanzada":!best?"Sin registros":
    (i===1?"Reduce "+clock(delta):"Faltan "+unitValue(delta,i))+" · En progreso"};
}
function chart(){
  let rows=data.physicalLogs.filter(r=>r.type===metric).sort((a,b)=>a.date.localeCompare(b.date));
  const select=`<select id="metric" aria-label="Filtrar evolución por prueba">${options(pruebas,metric)}</select>`;
  if(!rows.length)return panel("Evolución",select+line("Aún no hay marcas para esta prueba.",btn("record","Registrar","","plus")));
  const many=rows.length>20;
  if(!showAll)rows=rows.slice(-20);
  const values=rows.map(r=>r.value),max=values.reduce((a,b)=>Math.max(a,b)),min=values.reduce((a,b)=>Math.min(a,b));
  const points=values.map((v,i)=>[rows.length===1?300:12+i*576/(rows.length-1),max===min?70:124-108*(v-min)/(max-min)]);
  return panel("Evolución",select+(many?btn("all",showAll?"Últimas 20":"Ver todo"):"")+`<svg viewBox="0 0 600 146" class="plot" role="img" aria-label="Evolución por entrenamiento de ${pruebas[metric]}">
    <path d="M10 16H590 M10 70H590 M10 124H590" stroke="currentColor" opacity=".15"/>
    <polyline fill="none" stroke="currentColor" stroke-width="2.5" points="${points.join(" ")}"/>
    ${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor"><title>${rows[i].date} · ${unitValue(values[i],metric)}</title></circle>`).join("")}</svg>`+
    line(rows[0].date+" · "+unitValue(values[0],metric),rows.at(-1).date+" · "+unitValue(values.at(-1),metric)));
}
function physical(){
  return panel("Entrenamiento",`<div class="actions">${btn("record","Agregar registro","primary","plus")}
    ${btn("gpx","Importar GPX","","chart")}${tip("gpx")}${btn("gps","GPS en vivo","","gps")}</div><p>${reference}</p>
    <div class="actions">${btn("timer:60","1 min")}${btn("timer:120","2 min")}${btn("interval","5 × trote 60 s / sprint 20 s")}${btn("pace","Calculadora de ritmo")}</div>`)+weeklyPlan()+
    `<div class="targets">${pruebas.map((p,i)=>{
      const s=score(i);
      return panel(p,line(`<strong>${s.best?unitValue(s.best,i):"—"}</strong> / ${unitValue(s.target,i)}`,ring(pct(...s.pair)))+
        bar(...s.pair)+line(`<span class="${s.done?"ok":""}">${s.message}</span>`,btn("goal:"+i,"Meta","","edit"))+projection(s,i));
    }).join("")}</div>`+chart()+
    panel("Historial físico", data.physicalLogs.length?`<div class="table"><table><thead><tr><th>Fecha</th><th>Prueba</th><th>Marca</th><th>Acciones</th></tr></thead><tbody>
      ${data.physicalLogs.map((r,i)=>({...r,i})).sort((a,b)=>b.date.localeCompare(a.date)||b.i-a.i).map(r=>`<tr>
      <td>${r.date}</td><td>${pruebas[r.type]}<small>${esc(r.source)} · ${esc(r.notes)}</small></td>
      <td>${unitValue(r.value,r.type)}${r.durationSec&&r.type!==1?" · "+clock(r.durationSec):""}</td>
      <td><div class="actions">${btn("record:"+r.i,"Editar")}${btn("del:"+r.i,"Eliminar")}</div></td></tr>`).join("")}</tbody></table></div>`:
    line("Tu historial comienza con la primera marca.",btn("record","Registrar")));
}
function modal(title,html,submit,createLabel=""){
  const live=!createLabel;
  editor.innerHTML=`<form><h3 id="modalTitle">${title}</h3>${html}
    ${live?'<small>Los cambios válidos se guardan automáticamente.</small>':""}
    <p class="validation" role="alert"></p>
    <div class="actions"><button class="primary">${createLabel||"Listo"}</button>${live?"":btn("close","Cancelar")}</div></form>`;
  const form=editor.querySelector("form");
  const apply=()=>{
    if(!form.checkValidity())return false;
    const error=submit(Object.fromEntries(new FormData(form)));
    form.querySelector(".validation").textContent=error||"";
    if(error)return false;
    cloud.change(account);
    return true;
  };
  if(live){
    form.oninput=e=>{
      if(!["type","force","category"].includes(e.target.id))apply();
    };
    form.addEventListener("click",e=>{
      if(e.target.closest("[data-id]"))apply();
    });
  }
  editor.onsubmit=e=>{
    e.preventDefault();
    if(!apply())return;
    editor.close();
    render();
    if(!live)toast("Cambios guardados");
  };
  editor.showModal();
}
const quantity=(i,v)=>i===1?`<label>Tiempo en 3000 m (mm:ss)<input required name="value" placeholder="15:00" value="${v?clock(v):""}"></label>`:
  `<label>Marca (${unidades[i]})<input type="number" required name="value" min="1" max="10000000" value="${v||""}"></label>`;
function record(index,initial){
  const r=data.physicalLogs[index]||initial||{type:metric,date:today,source:"Manual"};
  const fields=i=>quantity(i,i===r.type?r.value:null)+(i===0||i===2?`<label>Duración opcional (mm:ss)<input name="duration" placeholder="00:00" value="${r.durationSec?clock(r.durationSec):""}"></label>`:"");
  modal("Registro físico",`<label>Fecha<input type="date" name="date" required max="${today}" value="${r.date}"></label>
    <label>Prueba<select name="type" id="test">${options(pruebas,r.type)}</select></label>
    <div id="fields">${fields(r.type)}</div>
    <label>Notas (opcional)<textarea name="notes" maxlength="1000">${esc(r.notes)}</textarea></label>
    ${r.warning?"<p>El GPX no incluye tiempos completos. Puedes añadir la duración manualmente.</p>":""}`,o=>{
    const type=+o.type,value=type===1?seconds(o.value.trim()):+o.value;
    if(!isDay(o.date)||o.date>today)return "Elige una fecha válida hasta hoy.";
    if(!value || (o.duration&&!seconds(o.duration)))return "Usa el formato mm:ss con un tiempo mayor a cero.";
    metric=type;
    data.physicalLogs[index??data.physicalLogs.length]={id:r.id||uuid(),date:o.date,type,value,
      durationSec:type===1?value:seconds(o.duration)||null,source:r.source,notes:o.notes.trim()};
  },index===undefined?"Registrar":"");
  $("#test").onchange=e=>$("#fields").innerHTML=fields(+e.target.value);
}
function haversine(a,b){
  const rad=Math.PI/180;
  const h=Math.sin((a.lat-b.lat)*rad/2)**2+
    Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2;
  return 12742000*Math.asin(Math.sqrt(Math.min(1,h)));
}
function parseGPX(text){
  if(!text.trim()||/<!DOCTYPE/i.test(text))throw Error();
  const doc=new DOMParser().parseFromString(text,"application/xml");
  if(doc.documentElement.localName!=="gpx"||doc.querySelector("parsererror"))throw Error();
  let meters=0,first,last,points=0;
  const segments=doc.getElementsByTagNameNS("*","trkseg");
  for(const seg of segments.length?segments:[doc]){
    let prev;
    for(const pt of seg.getElementsByTagNameNS("*","trkpt")){
      const lat=Number(pt.getAttribute("lat")||NaN),lon=Number(pt.getAttribute("lon")||NaN);
      if(!(Math.abs(lat)<=90&&Math.abs(lon)<=180))throw Error();
      if(prev)meters+=haversine(prev,{lat,lon});
      const time=Date.parse(pt.getElementsByTagNameNS("*","time")[0]?.textContent);
      if(!points++)first=time;
      last=time;
      prev={lat,lon};
    }
  }
  if(!points||meters<1||meters>10000000)throw Error();
  const durationSec=last>first?Math.round((last-first)/1000)||null:null;
  if(durationSec>10000000)throw Error();
  return {date:Number.isFinite(first)?getLocalDateKey(new Date(first)):now(),type:0,value:Math.floor(meters),
    durationSec,source:"GPX",warning:!durationSec};
}
function stopGPS(){
  if(!tracker)return;
  navigator.geolocation.clearWatch(tracker.watch);
  clearInterval(tracker.timer);
  tracker.lock?.release().catch(()=>{});
  tracker=null;
}
async function lockScreen(run){
  try{
    const lock=await navigator.wakeLock?.request("screen");
    if(run===tracker)run.lock=lock;
    else await lock?.release();
  }catch{/* El seguimiento también funciona sin bloqueo de pantalla. */}
}
function gps(){
  if(!navigator.geolocation||!window.isSecureContext)return toast("El GPS requiere HTTPS o localhost y un navegador compatible.");
  editor.innerHTML=`<h3 id="modalTitle">GPS en vivo</h3><p>En Android el navegador puede pausar el GPS si bloqueas la pantalla. Solo se guardan distancia y duración.</p>
    <div class="streak" id="distance">0 m</div><p id="pace">00:00 · — /km</p><p id="signal">Esperando una señal precisa…</p>
    <div class="actions">${btn("finish","Finalizar","primary")}${btn("close","Cancelar")}</div>`;
  editor.showModal();
  const run=tracker={start:Date.now(),meters:0};
  run.timer=setInterval(()=>{
    const sec=Math.floor((Date.now()-run.start)/1000);
    $("#distance").textContent=Math.floor(run.meters)+" m";
    $("#pace").textContent=clock(sec)+" · "+(run.meters>=10?clock(Math.round(sec*1000/run.meters)):"—")+" /km";
  },500);
  run.watch=navigator.geolocation.watchPosition(pos=>{
    if(run!==tracker)return;
    const {latitude:lat,longitude:lon,accuracy}=pos.coords;
    if(accuracy>35){$("#signal").textContent="Señal débil. Prueba en un lugar abierto.";return}
    const next={lat,lon,time:pos.timestamp};
    if(run.prev){
      const meters=haversine(run.prev,next);
      if(meters<Math.max(3,accuracy*.45))return;
      if(meters>12*(next.time-run.prev.time)/1000){run.prev=next;return}
      run.meters+=meters;
    }
    run.prev=next;
    $("#signal").textContent="GPS activo · precisión ±"+Math.ceil(accuracy)+" m";
  },error=>{
    if(run!==tracker)return;
    $("#signal").textContent=error.code===1?"Activa el permiso de ubicación para usar GPS.":"Sin señal GPS. Busca un lugar abierto.";
    if(error.code===1)stopGPS();
  },{enableHighAccuracy:true,maximumAge:0,timeout:20000});
  lockScreen(run);
}
function finish(){
  if(!tracker||tracker.meters<1){editor.close();toast("No se registró distancia.");return}
  const run=tracker;
  stopGPS();
  editor.close();
  record(undefined,{date:getLocalDateKey(new Date(run.start)),type:0,value:Math.floor(run.meters),
    durationSec:Math.max(1,Math.round((Date.now()-run.start)/1000)),source:"GPS"});
}

function file(gpx){
  const input=document.createElement("input"),original=data;
  input.type="file";input.accept=gpx?".gpx":".json";
  input.onchange=async()=>{
    try{
      if(input.files[0].size>20000000)return toast("El archivo supera los 20 MB.");
      const text=await input.files[0].text();
      if(data!==original)return;
      if(gpx)return record(undefined,parseGPX(text));
      const backup=JSON.parse(text);
      if(backup.user_id!==owner||![1,2].includes(backup.data?.schemaVersion))throw Error();
      if(backup.data.schemaVersion===1&&!validEntry(backup.data))throw Error();
      backup.data=migrateProgress(backup.data);
      if(!valid(backup.data))throw Error();
      if(confirm("¿Sustituir el perfil y el progreso de esta cuenta por los del respaldo?")){
        account=backup.data;activate(account.activeEnrollmentId);commit("Respaldo restaurado");
      }
    }catch{toast(gpx?"El archivo no contiene un recorrido GPX válido.":"Respaldo incompatible o de otra cuenta.")}
  };
  input.click();
}
async function copy(text){
  const session=owner;
  try{await navigator.clipboard.writeText(text)}
  catch{
    if(session!==owner)return;
    const field=document.createElement("textarea");
    (editor.open?editor:document.body).append(field);
    field.value=text;field.select();
    let success=false;
    try{success=document.execCommand("copy")}catch{/* Se ofrece copia manual. */}
    field.remove();
    if(!success)return prompt("Copia el prompt",text);
  }
  if(session===owner){
    if(editor.open){
      const hint=editor.querySelector(".validation");
      if(hint)hint.textContent="Copiado";
      else editor.querySelector("h3").textContent="Copiado";
    }else toast("Copiado");
  }
}
function show(d,id){
  if(owner!==id)clear();
  owner=id;
  account=d;
  activate(d.activeEnrollmentId);
  render();
}
function commit(message){
  cloud.change(account);
  render();
  if(message)toast(message);
}
function render(){
  const openSubjects=[...root.querySelectorAll("#results details")].map(el=>el.open);
  today=now();
  school=escuelas[data.schoolId.toUpperCase()];
  document.documentElement.dataset.force=forceIds[school.f];
  schedule();
  const name=esc(account.account.fullName.trim().split(/\s+/)[0]),track=esc(data.specialty);
  const photo=[school.photo,"assets/escuelas/run.webp","assets/escuelas/books.webp","assets/escuelas/chess.webp",school.photo,"assets/escuelas/notes.webp",school.photo][page];
  const summary=`${fuerzas[school.f]} · ${school.categoria}${track?" · "+track:""}`;
  const viewKey=[data.enrollmentId,page,today,name].join(":");
  if(!$(".shell")||root.dataset.view!==viewKey){
    root.dataset.view=viewKey;
    root.innerHTML=`<div class="shell"><aside>${brand}
    <div class="unit">${crest(school)}<div>${school.id}<small>${school.categoria}</small></div></div>
    <nav aria-label="Secciones">${pages.map((p,i)=>btn("go:"+i,navLabel(i,p),page===i?"selected":"",icons[i])).join("")}</nav>
    ${btn("logout","Cerrar sesión","exit","left")}</aside>
    <main class="dashboard"><header><strong>${pages[page]}</strong>${btn("help","? Ayuda","help")}<button id="sync" data-act="sync" aria-live="polite"></button></header>
    <section class="hero" style="--photo:url('${photo}')">${crest(school)}
    <div><b>${school.id} · ${summary}</b><h2>${page?pages[page]:"Hola, "+name}</h2>
    ${school.nombre}<p>${school.lema}</p></div></section>
    <h3 class="date">${fmt(today)}</h3><div id="content"></div></main></div>`;
  }
  $("#content").innerHTML=[home,physical,academic,psychological,checklist,personal,enrollmentCards][page]();
  loadLogos();
  root.querySelectorAll("#results details").forEach((el,i)=>{
    if(openSubjects[i])el.open=true;
  });
  root.querySelectorAll("[data-week]").forEach(el=>el.onchange=()=>{
    data.trainingPlan[el.dataset.week]=+el.value;cloud.change(account);
  });
  bindSchedule();
  bindAdmissions();
  status(...cloud.badge());
  if($("#metric"))$("#metric").onchange=e=>{metric=e.target.selectedIndex;render()};
  if($("#note"))$("#note").oninput=e=>{psychEntry().note=e.target.value;cloud.change(account)};
  if($("#search"))for(const key of ["search","subject","state","priority"]){
    $("#"+key).oninput=e=>{
      filters[key]=key==="search"?e.target.value:+e.target.value;
      $("#results").innerHTML=results();
    };
  }
}
const template=JSON.stringify([{subject:"Matemáticas",question:"¿Cuánto es 8 × 7?",options:["48","54","56","64"],answer:2,explanation:"Ocho grupos de siete suman 56."}],null,2);
function questionOK(q){
  const clean=(s,max)=>typeof s==="string"&&s.trim().length>0&&s.length<=max;
  return q&&Object.keys(q).sort().join()==="answer,explanation,options,question,subject"&&
    clean(q.subject,80)&&clean(q.question,500)&&clean(q.explanation,800)&&
    Array.isArray(q.options)&&q.options.length===4&&q.options.every(v=>clean(v,220))&&
    new Set(q.options.map(v=>v.trim().toLowerCase())).size===4&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4;
}
function valid(d){
  try{
    const unique=rows=>new Set(rows.map(v=>v.id)).size===rows.length;
    return d.schemaVersion===2&&typeof d.activeEnrollmentId==="string"&&Object.hasOwn(d.enrollments,d.activeEnrollmentId)&&
      typeof d.account.fullName==="string"&&Number.isFinite(Date.parse(d.clientUpdatedAt))&&
      Object.entries(d.enrollments).every(([id,v])=>{
        const listOK=a=>Array.isArray(a)&&unique(a)&&a.every(x=>typeof x.id==="string"&&typeof x.text==="string"&&typeof x.done==="boolean"&&(!x.expiry||isDay(x.expiry)));
        const profile={...v,schoolId:v.schoolId.toUpperCase(),fullName:d.account.fullName};
        return v.enrollmentId===id&&/^[a-z0-9][a-z0-9_-]{0,119}$/i.test(id)&&
          validEntry({...v,profile,clientUpdatedAt:d.clientUpdatedAt})&&unique(v.physicalLogs)&&
          Number.isFinite(Date.parse(v.addedAt))&&
          typeof v.label==="string"&&(!v.targetDate||isDay(v.targetDate))&&
          [v.dayDChecklist,v.documents,v.medicalChecklist].every(listOK)&&
          v.processTimeline.length===7&&v.processTimeline.every(x=>Number.isInteger(x.status)&&estadosIngreso[x.status]&&
            (!x.date||isDay(x.date))&&typeof x.note==="string")&&
          typeof v.convocatoriaNotes==="string"&&typeof v.trainingPlan==="object"&&v.trainingPlan&&
          Object.entries(v.trainingPlan).every(([day,i])=>/^[0-6]$/.test(day)&&Number.isInteger(i)&&training[i])&&
          v.dailySchedule&&Object.getPrototypeOf(v.dailySchedule)===Object.prototype&&
          Object.entries(v.dailySchedule).every(([day,ids])=>isDay(day)&&Array.isArray(ids)&&ids.every(id=>typeof id==="string"))&&
          [v.questionBank,v.wrongQuestions].every(a=>Array.isArray(a)&&a.every(questionOK))&&
          Array.isArray(v.academicDoubts)&&v.academicDoubts.every(d=>typeof d==="string"||typeof d?.text==="string")&&
          Array.isArray(v.quizHistory)&&v.quizHistory.every(q=>isDay(q.date)&&Number.isInteger(q.hits)&&q.hits>=0&&Number.isInteger(q.total)&&q.total>=q.hits)&&
          Number.isSafeInteger(v.pomodoroSessions)&&v.pomodoroSessions>=0&&Number.isSafeInteger(v.attentionBestScore)&&v.attentionBestScore>=0;
      });
  }catch{return false}
}

function activate(id){
  stopGPS();
  stopActivity();
  editor.close();
  editor.replaceChildren();
  editor.onsubmit=null;
  delete root.dataset.view;
  account.activeEnrollmentId=id;
  data=account.enrollments[id];
  filters={search:"",subject:0,state:0,priority:0};
  metric=0; showAll=false; tracking=false;
  $("#toast").replaceChildren();
}
function enrollmentCards(){
  return panel("Escuelas / Mis progresos "+tip("progress"),btn("addEnrollment","Añadir otro progreso","primary","plus")+
    Object.values(account.enrollments).map(v=>{
      const s=escuelas[v.schoolId.toUpperCase()],id=v.enrollmentId,active=v===data;
      return `<article><div class="row"><div class="identity">${crest(s)}<div><b>${esc(v.label)}</b>
        <small>${s.id} · ${fuerzas[s.f]} · ${s.categoria} ${esc(v.specialty)}</small></div></div>
        ${active?'<span class="chip">Activo</span>':""}</div>
        <small>Creado el ${getLocalDateKey(new Date(v.addedAt))} · Racha de ${streak(v)[0]} días</small>
        ${bar(overall(v),100)}
        <div class="actions">${btn("openEnrollment:"+id,"Abrir progreso",active?"":"primary")}
        ${btn("label:"+id,"Renombrar etiqueta")}
        ${Object.keys(account.enrollments).length>1?btn("removeEnrollment:"+id,"Eliminar progreso","danger"):""}</div></article>`;
    }).join("")+"<small>Promedio de metas físicas, temario estudiado, lección y hábitos de hoy.</small>");
}
function overall(v){
  const list=syllabus(escuelas[v.schoolId.toUpperCase()],v.specialty);
  const physical=v.physicalTargets.reduce((sum,_,i)=>sum+pct(...score(i,v).pair),0)/6;
  return (physical+pct(list.filter(t=>v.academicProgress[t.id]).length,list.length)+
    (v.psychLogs[today]?.done?100:0)+pct(v.habits.checks[today]?.length||0,6))/4;
}
function profile(){
  modal("Editar perfil",fullInput(account.account.fullName),o=>{
    if(!/\S\s+\S/.test(o.full.trim()))return "Indica nombre y apellido.";
    account.account.fullName=o.full.trim();
  },"Guardar");
}
function addEnrollment(){
  let selected;
  modal("Añadir otro progreso",'<div id="choice"></div><label>Etiqueta opcional<input name="label" maxlength="80"></label>',o=>{
    const p=selected(account.account.fullName);
    if(!validProfile(p))return "Elige una escuela.";
    const next=newEnrollment(p);
    if(o.label.trim())next.label=o.label.trim();
    account.enrollments[next.enrollmentId]=next;
    activate(next.enrollmentId);
    page=6;
  },"Crear progreso");
  selected=picker($("#choice"));
}
function popup(title,content){
  editor.onsubmit=null;
  editor.innerHTML=`<h3 id="modalTitle">${title}</h3>${content}<div class="actions">${btn("close","Cerrar")}</div>`;
  editor.showModal();
}
function conflict(){
  stopActivity();stopGPS();
  popup("Se detectaron cambios en otro dispositivo",`<p>El guardado se ha pausado para evitar sobrescribir otra versión. Descarga tu respaldo antes de elegir. Se sustituirá la cuenta completa, incluidos todos los intentos.</p>
    <div class="actions">${btn("export","Descargar copia local")}${btn("cloudVersion","Cargar nube")}${btn("localVersion","Conservar versión local")}</div>`);
}
function countdown(){
  const remaining=dayNumber(data.targetDate)-dayNumber(today);
  return `<section class="objective row"><div><b>${!data.targetDate?"Define tu fecha objetivo":remaining===0?"¡Hoy es el Día D!":remaining>0?"Faltan "+remaining+" días":"Fecha objetivo superada"}</b>
    <small>${esc(data.label)} · ${data.targetDate||"Sin fecha"}</small></div>
    <div class="actions">${btn("date","Fecha objetivo")}${btn("share","Compartir resumen","","up")}</div></section>`;
}
function share(){
  const lines=[school.id+" · "+today,"Avance personal   "+pct(overall(data),100)+"%",
    "Racha   "+streak()[0]+" días","Materias de hoy   "+plan.filter(completed).length+" / 7",
    "Hábitos   "+checks().length+" / 6"];
  popup("Compartir resumen",`<canvas width="1000" height="700"></canvas><div class="actions">${btn("png","Descargar PNG","primary")}${btn("summary","Copiar texto")}</div>`);
  const canvas=editor.querySelector("canvas"),ctx=canvas.getContext("2d");
  ctx.fillStyle="#0C1220";ctx.fillRect(0,0,1000,700);
  ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--accent");
  ctx.font="bold 64px sans-serif";ctx.fillText("MaynerOps",70,110);
  ctx.fillStyle="#F4F7FB";ctx.font="42px sans-serif";
  lines.forEach((text,i)=>ctx.fillText(text,70,220+i*94));
  $('[data-act="summary"]').onclick=()=>copy(["MaynerOps",...lines].join("\n"));
  $('[data-act="png"]').onclick=()=>{
    const a=document.createElement("a");a.download="maynerops-"+today+".png";a.href=canvas.toDataURL();a.click();
  };
}
// Solo una actividad cronometrada por diálogo. Los plazos no dependen del
// número de ticks que el navegador decida entregar en segundo plano.
let activity,audio;
function stopActivity(){
  clearInterval(activity);
  activity=null;
}
function soundReady(){
  try{
    audio??=new AudioContext();
    audio.resume().catch(()=>{});
  }catch{/* Las señales visuales siguen disponibles sin audio. */}
}
function signal(){
  try{
    navigator.vibrate?.(100);
    if(!audio)return;
    const tone=audio.createOscillator(),gain=audio.createGain(),at=audio.currentTime;
    tone.connect(gain).connect(audio.destination);
    gain.gain.setValueAtTime(.075,at);
    gain.gain.exponentialRampToValueAtTime(.001,at+.4);
    tone.frequency.value=660;tone.start();tone.stop(at+.4);
  }catch{/* El dispositivo puede no permitir vibración o audio. */}
}
function runClock(title,phases,pomodoro=false){
  soundReady();
  let index=0,remaining=phases[0][1]*1000,end=Date.now()+remaining,paused=false;
  popup(title,`<p id="phase"></p><div class="digits" id="digits"></div><button id="pause">Pausa</button>`);
  const pause=$("#pause");
  pause.onclick=()=>{
    if(!paused)remaining=Math.max(0,end-Date.now());
    else end=Date.now()+remaining;
    paused=!paused;
    pause.textContent=paused?"Reanudar":"Pausa";
  };
  function tick(){
    if(paused)return;
    while(Date.now()>=end){
      signal();
      if(pomodoro&&index===0){
        data.pomodoroSessions++;
        cloud.change(account);
        if($("#sessions"))$("#sessions").textContent=data.pomodoroSessions;
      }
      if(++index===phases.length){
        stopActivity();
        $("#digits").textContent="00:00";$("#phase").textContent="Sesión terminada";pause.hidden=true;
        return;
      }
      end+=phases[index][1]*1000;
    }
    $("#phase").textContent=phases[index][0];
    $("#digits").textContent=clock(Math.ceil((end-Date.now())/1000));
  }
  activity=setInterval(tick,200);tick();
}
function attention(){
  const end=Date.now()+60000;
  let hits=0,miss=0;
  popup("Atención · Encuentra el distinto",'<p id="stats"></p><div class="matrix"></div>');
  const matrix=$(".matrix");
  function round(){
    const [a,b]=["68","O0","QP","MN","53","98"][Math.floor(Math.random()*6)];
    const odd=Math.floor(Math.random()*25);
    matrix.innerHTML=Array.from({length:25},(_,i)=>`<button type="button">${i===odd?a:b}</button>`).join("");
    matrix.onclick=e=>{
      if(e.target.tagName!=="BUTTON"||Date.now()>=end)return;
      if(e.target.textContent===a)hits++;else miss++;
      round();tick();
    };
  }
  function tick(){
    const left=Math.max(0,Math.ceil((end-Date.now())/1000));
    $("#stats").textContent=left+" s · "+hits+" aciertos · "+miss+" errores";
    if(left)return;
    stopActivity();
    const score=Math.max(0,hits-miss);
    data.attentionBestScore=Math.max(score,data.attentionBestScore);
    matrix.onclick=null;
    matrix.replaceWith("Puntaje: "+score+" · Mejor: "+data.attentionBestScore);
    commit();
  }
  round();tick();activity=setInterval(tick,200);
}
function doubts(){
  return panel("Dudas de estudio",data.academicDoubts.map((d,i)=>line(esc(d.text||d),btn("solved:"+i,"Resuelta"))).join("")||
    "<p>Sin dudas pendientes. Añade una desde el horario para volver a ella.</p>");
}
function quizPanel(){
  const recent=data.quizHistory.at(-1);
  return panel("Práctica cronometrada",`<small>Hasta 5 preguntas · 2 min · Pomodoros completados: <span id="sessions">${data.pomodoroSessions}</span></small>
    <div class="actions">${btn("quiz","Quiz corto","primary")}${btn("calcQuiz","Cálculo")}${btn("questions","Importar preguntas (JSON)")}${tip("questions")}
    ${data.questionBank.length?btn("customQuiz","Mis preguntas · "+data.questionBank.length):""}</div>
    ${recent?`<p>Última práctica · ${esc(recent.date)} · ${Number(recent.hits)} de ${Number(recent.total)} aciertos</p>`:""}
    <h4>Banco de fallos</h4>${data.wrongQuestions.length?btn("retryQuiz","Repasar fallos · "+data.wrongQuestions.length):"<small>Aún no hay fallos. Aquí podrás practicar las respuestas incorrectas.</small>"}`);
}
function importQuestions(){
  modal("Importar preguntas (JSON)",`<p>Arreglo de 1 a 50 preguntas, cuatro alternativas distintas y answer de 0 a 3. Máximo 100 KB por carga y 500 preguntas por progreso.</p>
    ${btn("template","Copiar plantilla JSON")}<label>Preguntas<textarea name="questions" maxlength="100000" required placeholder="${esc(template)}"></textarea></label>`,o=>{
    let list;
    if(new Blob([o.questions]).size>100000)return "El archivo supera los 100 KB.";
    try{list=JSON.parse(o.questions)}catch{return "JSON inválido. Copia la plantilla sin bloques de código."}
    if(!Array.isArray(list)||!list.length||list.length>50||!list.every(questionOK))return "Revisa la estructura de las preguntas con la plantilla.";
    if(data.questionBank.length+list.length>500)return "Se superaría el límite de 500 preguntas.";
    data.questionBank.push(...list);
  },"Importar");
}
function shuffle(list){
  const out=list.slice();
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [out[j],out[i]]=[out[i],out[j]];
  }
  return out;
}
function quiz(mode){
  const retry=mode==="retryQuiz";
  let pool=retry?data.wrongQuestions:mode==="customQuiz"?data.questionBank:
    mode==="calcQuiz"?bancoBase.filter(q=>q.subject==="Cálculo"):[...bancoBase,...data.questionBank];
  const questions=shuffle(pool).slice(0,5);
  if(mode==="quiz"){
    const calculusToday=[...plan,...reviews].some(t=>t.title.startsWith("Cálculo"));
    const subjects=shuffle([...new Set(pool.map(q=>q.subject))].filter(m=>m!=="Cálculo"||!calculusToday));
    if(calculusToday)subjects.unshift("Cálculo");
    subjects.slice(0,5).forEach((subject,i)=>{
      questions[i]=shuffle(pool.filter(q=>q.subject===subject))[0];
    });
  }
  if(!questions.length)return;
  let hits=0,index=0,answered=false,finished=false;
  const end=Date.now()+120000;
  popup("Quiz corto",'<p id="timeLeft"></p><div id="runner"></div>');
  const runner=$("#runner");
  function finishQuiz(){
    if(finished)return;
    finished=true;stopActivity();
    data.quizHistory.push({id:uuid(),date:today,hits,total:questions.length,mode});
    $("#timeLeft").textContent="Resultado · "+hits+" de "+questions.length+" aciertos";
    runner.replaceChildren(index===questions.length?"Práctica completada":"Tiempo agotado");
    commit();
  }
  function ask(){
    if(index===questions.length)return finishQuiz();
    const q=questions[index];
    answered=false;
    runner.innerHTML=`<small>${index+1} / ${questions.length} · ${esc(q.subject)}</small><h4>${esc(q.question)}</h4>
      ${shuffle([0,1,2,3]).map(i=>`<button data-option="${i}">${esc(q.options[i])}</button>`).join("")}<div id="feedback" aria-live="polite"></div>`;
    runner.onclick=e=>{
      if(Date.now()>=end)return finishQuiz();
      if(e.target.id==="nextQuestion"){index++;ask();return}
      if(answered||e.target.dataset.option===undefined)return;
      answered=true;
      const right=+e.target.dataset.option===q.answer;
      const found=data.wrongQuestions.findIndex(x=>x.question===q.question&&x.subject===q.subject&&x.options[x.answer]===q.options[q.answer]);
      if(right){hits++;if(retry&&found!==-1)data.wrongQuestions.splice(found,1)}
      else if(found===-1)data.wrongQuestions.push(q);
      runner.querySelectorAll("[data-option]").forEach(b=>{b.disabled=true;if(+b.dataset.option===q.answer)b.classList.add("ok")});
      $("#feedback").innerHTML=`<h4>${right?"¡Correcto!":"Respuesta: "+esc(q.options[q.answer])}</h4>
        <p>${esc(q.explanation)}</p><button class="primary" id="nextQuestion">${index+1===questions.length?"Ver resultado":"Siguiente"}</button>`;
      cloud.change(account);
    };
  }
  function tick(){
    if(Date.now()>=end)return finishQuiz();
    $("#timeLeft").textContent=clock(Math.ceil((end-Date.now())/1000))+" · "+hits+" aciertos";
  }
  ask();activity=setInterval(tick,200);tick();
}
function weeklyPlan(){
  return panel("Plan semanal "+tip("rest"),`<small>El descanso protege la racha. Ajusta el esfuerzo a tus condiciones.</small>
    <div class="week">${["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"].map((d,i)=>
      `<label>${d}<select data-week="${i}">${options(training,data.trainingPlan[i]??[0,2,1,3,2,0,4][i])}</select></label>`).join("")}</div>`);
}
function projection(s,i){
  const weeks=Math.ceil((dayNumber(data.targetDate)-dayNumber(today))/7);
  const remaining=Math.abs(s.target-s.best);
  const ratio=pct(...s.pair);
  return `<small>${s.done?"Meta lograda":ratio>=90?"Competitivo":ratio>=50?"En camino":"En inicio"} · Referencial</small>`+
    (weeks>0&&s.best&&!s.done?`<small>En ${weeks} sem · ~${Math.ceil(remaining/weeks)} ${unidades[i]}/sem ${i===1?"menos":"más"}</small>`:"");
}
function pace(){
  popup("Ritmo objetivo · 3,000 m",`<label>Tiempo (mm:ss)<input id="goalTime" value="${clock(data.physicalTargets[1])}"></label><p id="splits"></p>`);
  const format=t=>pad(Math.floor(t/60))+":"+(t%60).toFixed(2).padStart(5,"0");
  const calc=()=>{
    const t=seconds($("#goalTime").value.trim());
    $("#splits").textContent=t?format(t/3)+" /km · "+format(t*400/3000)+" por vuelta de 400 m":"Usa mm:ss y un tiempo positivo.";
  };
  $("#goalTime").oninput=calc;calc();
}

const tip=key=>`<button type="button" class="tip" data-act="tip:${key}" aria-label="Más información: ${esc(DATOS.tips[key])}" aria-haspopup="dialog">?</button>`;
function help(){
  const groups=DATOS.faqGroups.filter((_,i)=>data||i!==1);
  popup("Ayuda · Preguntas frecuentes",`<input type="search" id="helpSearch" aria-label="Buscar en Ayuda" placeholder="Buscar en Ayuda…">
    <div id="answers"></div>`);
  const query=$("#helpSearch");
  query.oninput=()=>{
    const term=normalize(query.value.trim());
    const quick=term?"":"<h4>Guía rápida · 5 pasos</h4><ol>"+DATOS.quickStart.map(t=>"<li>"+esc(t)+"</li>").join("")+"</ol>";
    $("#answers").innerHTML=quick+groups.map(([group,...items])=>{
      const matches=items.map(item=>typeof item==="number"?DATOS.faq[item]:item)
        .filter(([q,a])=>normalize(group+" "+q+" "+a).includes(term));
      return matches.length?`<h4>${esc(group)}</h4>`+matches.map(([q,a])=>
        `<details ${term?"open":""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(""):"";
    }).join("")||"<p>Sin resultados. Prueba con otra palabra.</p>";
  };
  query.oninput();
  query.focus();
}

function action(e){
  const button=e.target.closest("[data-act]");
  if(!button)return;
  const [op,arg]=button.dataset.act.split(":"),i=Number(arg);
  if(op==="close"){stopActivity();stopGPS();editor.close();if(page===2)render();return}
  if(op==="help")return help();
  if(op==="tip")return popup("Ayuda contextual",`<p>${esc(DATOS.tips[arg])}</p>`);
  if(op==="reload")return location.reload();
  if(op==="logout")return cloud.logout();
  if(op==="sync")return cloud.retry();
  if(!data)return;
  if(now()!==today&&!editor.open){render();return toast("Nuevo día. Revisa el horario actualizado.")}
  const t=topics.find(t=>t.id===arg);
  switch(op){
    case "cloudVersion":case "localVersion":
      if(confirm("¿Sustituir la otra versión completa?")){
        editor.close();cloud.resolve(op==="cloudVersion");
      }
      return;

    case "date":return modal("Fecha objetivo",`<label>Día D<input type="date" name="target" value="${data.targetDate}"></label>`,o=>{data.targetDate=o.target},"Guardar");
    case "share":return share();
    case "addEnrollment":return addEnrollment();
    case "openEnrollment":activate(arg);page=0;window.scrollTo(0,0);break;
    case "label":return modal("Renombrar etiqueta",`<label>Etiqueta<input maxlength="80" name="text" required value="${esc(account.enrollments[arg].label)}"></label>`,o=>{
      if(!o.text.trim())return "Escribe una etiqueta.";
      account.enrollments[arg].label=o.text.trim();
    },"Guardar");
    case "removeEnrollment":
      if(Object.keys(account.enrollments).length<2)return;
      return modal("Eliminar progreso",`<p>Se eliminarán todos los registros de ${esc(account.enrollments[arg].label)}. Esta acción es permanente.</p>`,()=>{
        delete account.enrollments[arg];
        if(arg===data.enrollmentId)activate(Object.keys(account.enrollments)[0]);
      },"Confirmar eliminación");
    case "pomo":return popup("Pomodoro",`<div class="actions">${btn("focus:25","25/5")}${btn("focus:50","50/10")}</div>`);
    case "focus":return runClock("Pomodoro",[["Estudio",i*60],["Descanso",i*12]],true);
    case "timer":return runClock("Temporizador",[["Entrenamiento",i]]);
    case "interval":return runClock("Intervalos",Array.from({length:10},(_,n)=>n%2?["Sprint",20]:["Trote",60]));
    case "pace":return pace();
    case "all":showAll=!showAll;render();return;
    case "attention":return attention();
    case "quiz":case "customQuiz":case "retryQuiz":case "calcQuiz":return quiz(op);
    case "questions":return importQuestions();
    case "template":return copy(template);
    case "doubt":return modal("Añadir a dudas",`<b>${t.title}</b><label>Mi duda<textarea name="text" maxlength="600" required></textarea></label>`,o=>{
      if(!o.text.trim())return "Escribe tu duda.";
      data.academicDoubts.push({id:uuid(),date:today,topic:t.id,text:t.title+" · "+o.text.trim()});
    },"Añadir");
    case "solved":{
      const [removed]=data.academicDoubts.splice(i,1);
      commit();return toast("Duda resuelta",()=>data.academicDoubts.splice(i,0,removed));
    }
    case "go":page=i;window.scrollTo(0,0);render();return;
    case "tab":tracking=i===1;render();return;
    case "extra":
      if(page!==2){page=2;render()}
      $("#search").focus();
      $("#catalog").scrollIntoView({block:"start"});
      return;
    case "block":return completeBlock([...plan,...reviews].find(item=>item.id===arg));
    case "mixCopy":return copy(quizPrompt());
    case "mixDone":{
      if(quizDone())return;
      data.mixedQuizzes??={};
      const entries=data.mixedQuizzes[today]??={};
      entries[quizKey()]={completedAt:new Date().toISOString(),topics:[...plan,...reviews].map(item=>item.id)};
      return commit("Quiz mixto completado. Tu racha está al día.");
    }
    case "pdf":{
      const f=linkedFiles(data.schoolId)[i];
      return popup(esc(f.title),`<div class="actions">${pdfLinks(f)}</div><iframe title="${esc(f.title)}" src="${f.path}" loading="lazy"></iframe>`);
    }
    case "req":
    case "dayD":
    case "medical":
    case "documents":{
      const items=op==="req"?requirements():admission()[op];
      const item=items[i];
      item.done=!item.done;
      button.classList.toggle("ok",item.done);
      button.setAttribute("aria-pressed",item.done);
      button.innerHTML=icon(item.done?"done":"plus",18)+esc(item.text);
      const meter=op==="req"?$("#content .meter"):button.closest(".card").querySelector(".meter");
      meter.outerHTML=bar(items.filter(r=>r.done).length,items.length);
      if(!item.done)toast("Elemento desmarcado",()=>{item.done=true});
      cloud.change(account);
      return;
    }
    case "discard":{
      if(!data.documents[i]?.custom)return;
      const [doc]=data.documents.splice(i,1);
      commit();return toast("Documento eliminado",()=>data.documents.splice(i,0,doc));
    }
    case "dayEdit":
    case "custom":{
      const doc=op==="custom",docs=doc?data.documents:data.dayDChecklist,entry=docs[i];
      return modal((entry?"Editar ":"Añadir ")+(doc?"documento":"elemento del Día D"),
        `<label>Nombre<input required name="text" maxlength="240" value="${esc(entry?.text)}"></label>
        ${doc?`<label>Vence el… (opcional)<input type="date" name="expiry" value="${entry?.expiry||""}"></label>`:""}`,o=>{
          if(!o.text.trim())return "Escribe el nombre.";
          const fields={text:o.text.trim(),expiry:o.expiry||""};
          if(entry)Object.assign(entry,fields);
          else docs.push({id:uuid(),...fields,done:false,custom:true});
        },"Guardar");
    }
    case "habit":{
      const checked=!checks().includes(i);
      data.habits.checks[today]=checked?[...checks(),i]:checks().filter(x=>x!==i);
      if(!checked){
        const day=today;
        toast("Hábito desmarcado",()=>{data.habits.checks[day]=[...new Set([...data.habits.checks[day],i])]});
      }
      if(page!==0)break;
      if(checks().length===6||!checked&&checks().length===5){
        button.closest(".card").outerHTML=habits();
      }
      button.classList.toggle("ok",checked);
      button.setAttribute("aria-pressed",checked);
      button.innerHTML=icon(checked?"done":"plus",18)+esc(data.habits.definitions[i]);
      $(".rings .stat:last-child .ring").outerHTML=ring(pct(checks().length,6));
      cloud.change(account);
      return;
    }
    case "rename":
      return modal("Editar hábito",`<label>Hábito<input required maxlength="70" name="text" value="${esc(data.habits.definitions[i])}"></label>`,o=>{
        if(!o.text.trim())return "Escribe el hábito.";
        data.habits.definitions[i]=o.text.trim();
      });
    case "lesson":{
      const entry=psychEntry();
      if(entry.done)return toast("Ya completaste la lección de hoy.");
      entry.done=true;entry.doneAt=new Date().toISOString();
      toast("Lección completada. Tu racha se actualizó.");break;
    }
    case "psy":return copy(DATOS.psicologicos[promptId][1]+" Adáptalo a "+school.id+" "+data.specialty+". Haz una pregunta por turno y dame retroalimentación al final.");
    case "copy":if(t)return copy(quizPrompt(t));return;
    case "learn":if(!t)return;learn(t);break;

    case "edit":{
      const r=requirements()[i]||{id:uuid(),group:"Mis requisitos",text:"",done:false};
      return modal(arg?"Editar requisito":"Añadir requisito",`<label>Requisito<textarea required name="text" maxlength="500">${esc(r.text)}</textarea></label>
        <label>Nota (opcional)<textarea maxlength="1000" name="note">${esc(r.note)}</textarea></label>`,o=>{
        if(!o.text.trim())return "Escribe un requisito.";
        Object.assign(r,{text:o.text.trim(),note:o.note.trim()});
        if(!arg)requirements().push(r);
      },arg?"":"Añadir");
    }
    case "goal":return modal(pruebas[i],quantity(i,data.physicalTargets[i]),o=>{
      const v=i===1?seconds(o.value):+o.value;
      if(!v)return "Indica un tiempo mayor que cero en mm:ss.";
      data.physicalTargets[i]=v;
    });
    case "record":return record(arg===undefined?undefined:i);
    case "del":if(!confirm("¿Eliminar esta marca y recalcular el progreso?"))return;{
      const [removed]=data.physicalLogs.splice(i,1);
      commit();return toast("Registro eliminado",()=>data.physicalLogs.splice(i,0,removed));
    }
    case "gps":return gps();
    case "finish":return finish();
    case "gpx":case "import":return file(op==="gpx");
    case "profile":return profile();
    case "export":{
      const a=document.createElement("a");
      a.download="MaynerOps-"+school.id+"-"+today+".json";
      a.href=URL.createObjectURL(new Blob([JSON.stringify({user_id:owner,data:account},null,2)],{type:"application/json"}));
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return;
    }
    default:return;
  }
  commit();
}
editor.onclick=root.onclick=action;
editor.addEventListener("cancel",()=>{stopActivity();stopGPS();if(data)render()});
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&tracker)lockScreen(tracker);
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&editor.open){
    event.preventDefault();stopActivity();stopGPS();editor.close();if(data)render();return;
  }
  if(event.ctrlKey||event.altKey||event.metaKey||event.target.matches("input,textarea,select,[contenteditable]"))return;
  if(event.key==="/"){
    const search=editor.open?$("#helpSearch"):$("#search");
    if(search){event.preventDefault();search.focus()}
    return;
  }
  if(editor.open)return;
  if(event.key==="?"){event.preventDefault();help();return}
  if(!data)return;
  if(/^[1-7]$/.test(event.key))page=+event.key-1;else return;
  window.scrollTo(0,0);render();
});
setInterval(()=>{if(data&&today!==now()&&!editor.open)render()},15000);
if("serviceWorker" in navigator&&window.isSecureContext&&(location.protocol==="https:"||["localhost","127.0.0.1","[::1]"].includes(location.hostname))){
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
}
cloud.connect({conflict,login,loading,clear,setup,valid,validProfile,blank,status,show,failure,toast});
})();
