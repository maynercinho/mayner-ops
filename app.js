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
const crest=s=>`<span class="crest"><span>${s.id}</span><img src="${s.logo}" alt="${s.id}" hidden></span>`;
const reference="Datos referenciales — confirmar con la convocatoria oficial vigente";
const pages=["Hoy","Físico","Académico","Psicológico","Requisitos","Cuenta"];
const icons=["grid","activity","book","brain","clip","user"];
const pad=n=>String(n).padStart(2,"0");
const iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join("-");
const now=()=>iso(new Date());
const dayNumber=d=>Date.parse(d+"T00:00:00Z")/86400000;
function shift(d,n){
  const date=new Date(d+"T12:00");
  date.setDate(date.getDate()+n);
  return iso(date);
}
const fmt=d=>new Date(d+"T12:00").toLocaleDateString("es-EC",{weekday:"long",day:"numeric",month:"long"});
const isDay=d=>typeof d==="string" && /^\d{4}-\d\d-\d\d$/.test(d) && shift(d,0)===d;
const clock=n=>pad(Math.floor(n/60))+":"+pad(n%60);
const seconds=s=>/^\d{1,5}:[0-5]\d$/.test(s)?Number(s.split(":")[0])*60+Number(s.slice(-2)):0;
const uuid=()=>crypto.randomUUID();
let data,owner,school,page=0,today,metric=0,topics,plan,reviews,promptId,tracker,timer;
let tracking=false;
let filters={search:"",subject:0,state:0};
function toast(text){
  clearTimeout(timer);
  $("#toast").textContent=text;
  timer=setTimeout(()=>$("#toast").textContent="",4100);
}
function loadLogos(){
  document.querySelectorAll(".crest img[hidden]").forEach(img=>{
    img.onerror=()=>img.remove();
    img.onload=()=>{
      if(img.naturalWidth>1){
        img.hidden=false;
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
  data=owner=school=today=topics=plan=reviews=promptId=undefined;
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
  return {schemaVersion:1,profile,requirements:{},physicalTargets:[...escuelas[profile.schoolId].metas],
    physicalLogs:[],academicProgress:{},psychLogs:{},
    habits:{definitions:[...DATOS.habitos],checks:{}},clientUpdatedAt:new Date().toISOString()};
}
function valid(d){
  const map=(v,test)=>v && Object.getPrototypeOf(v)===Object.prototype && Object.entries(v).every(([k,x])=>test(k,x));
  const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=10000000;
  try{
    const checklistOK=items=>Array.isArray(items)&&items.every(item=>
      typeof item.text==="string"&&typeof item.done==="boolean");
    // Los respaldos anteriores a la ampliación no tienen estas cuatro propiedades.
    if(!map(d.studyTimes??{},(i,v)=>/^[0-7]$/.test(i)&&timeValid(v.start)&&
      Number.isInteger(v.minutes)&&v.minutes>=1&&v.minutes<=240))return false;
    if(!map(d.mixedQuizzes??{},(day,entries)=>isDay(day)&&map(entries,(key,v)=>
      Object.hasOwn(escuelas,key.split("-")[0])&&Number.isFinite(Date.parse(v.completedAt))&&
      Array.isArray(v.topics)&&v.topics.length>0&&v.topics.every(id=>typeof id==="string"))))return false;
    if(!map(d.practiceDays??{},(day,ids)=>isDay(day)&&Array.isArray(ids)&&ids.every(id=>typeof id==="string")))return false;
    if(!map(d.admissions??{},(key,v)=>Object.hasOwn(escuelas,key)&&typeof v.updates==="string"&&
      checklistOK(v.documents)&&checklistOK(v.medical)&&Array.isArray(v.stages)&&v.stages.length===etapasIngreso.length&&
      v.stages.every(s=>Number.isInteger(s.status)&&!!estadosIngreso[s.status]&&
        (s.date===""||isDay(s.date))&&typeof s.note==="string")))return false;
    return d.schemaVersion===1 && validProfile(d.profile) && Number.isFinite(Date.parse(d.clientUpdatedAt)) &&
      d.physicalTargets.length===6 && d.physicalTargets.every(positive) &&
      d.physicalLogs.every(r=>isDay(r.date)&&typeof r.id==="string"&&Number.isInteger(r.type)&&!!pruebas[r.type]&&positive(r.value)&&
        (r.durationSec===null||positive(r.durationSec))&&typeof r.notes==="string") &&
      d.habits.definitions.length===6 && d.habits.definitions.every(h=>typeof h==="string"&&h.trim()) &&
      map(d.habits.checks,(k,v)=>isDay(k)&&v.every(i=>Number.isInteger(i)&&i>=0&&i<6)&&new Set(v).size===v.length) &&
      map(d.requirements,(k,v)=>Object.hasOwn(escuelas,k)&&v.every(r=>typeof r.text==="string"&&typeof r.done==="boolean"&&typeof r.group==="string")) &&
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
  $(".brandSlot").innerHTML=brand;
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
const quizKey=()=>school.id+(data.profile.specialty?"-"+data.profile.specialty:"");
const quizDone=()=>!!data.mixedQuizzes?.[today]?.[quizKey()];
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
  topics=temas.flatMap((subject,m)=>subject.map((title,i)=>({title,m,id:m+"-"+i})));
  const special=data.profile.specialty==="Máquinas"?"Motores y ciclos térmicos":school.f===1?"Flotación y principio de Arquímedes":school.f===2?"Sustentación y presión":"Vectores y pendientes en terreno";
  topics.unshift({title:special,m:1,id:"fis-"+special.split(" ")[0]});
  if(school.f!==0)topics.unshift({title:school.f===1?"Inglés náutico • bridge, deck, port y starboard":"Inglés aeronáutico • runway, altitude, speed y heading",m:4,id:"eng-"+school.f});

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
  const syllabus=tasks.map(v=>"- "+materias[v.m]+" · "+v.title+" ("+
    (v.kind||((due(v)||reviewed(v))?"Refuerzo":progress(v)?"Estudiado":"Nuevo"))+")").join("\n");
  const request=t?"Prepara un quiz interactivo de 5 a 10 preguntas sobre el tema indicado.":
    "Prepara un examen mixto de "+Math.max(10,tasks.length)+" preguntas. Intercala las materias sin agruparlas. Incluye al menos una pregunta de cada tema y de cada refuerzo de esta lista.";
  return [request,"Soy aspirante a "+school.id+" "+data.profile.specialty+" ("+school.categoria+", Ecuador). Nivel de bachillerato, con dificultad progresiva y ejercicios de aplicación para los refuerzos.",
    syllabus,"Formula una pregunta por turno, con cuatro opciones y una sola respuesta correcta. Espera mi respuesta antes de continuar. Al final da mi puntuación, la corrección explicada de cada pregunta y recomendaciones por materia."].join("\n");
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
  if(!total)return 0;
  return value>=total?100:Math.min(99.9,+(100*value/total).toFixed(1));
}
function bar(value,total){
  const p=pct(value,total);
  return `<div class="meter ${p===100?"ok":""}"><div class="rail"><i style="width:${p}%"></i></div>${p}%</div>`;
}
function ring(p){
  return `<span class="ring ${p===100?"ok":""}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="34" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-p}"/></svg>${p}%</span>`;
}
function streak(){
  const lessons=Object.keys(data.psychLogs).filter(d=>data.psychLogs[d].done);
  const quizzes=Object.keys(data.mixedQuizzes||{}).filter(d=>Object.keys(data.mixedQuizzes[d]).length);
  const days=[...new Set([...lessons,...quizzes])].filter(d=>d<=today).sort();
  let count=0,best=0,prev;
  for(const d of days){
    count=prev && shift(prev,1)===d?count+1:1;
    best=Math.max(best,count);
    prev=d;
  }
  return [prev>=shift(today,-1)?count:0,best];
}
const checks=()=>data.habits.checks[today]||[];
function habits(edit=false){
  return panel("Hábitos de hoy",data.habits.definitions.map((text,i)=>{
    const checked=checks().includes(i);
    return line(btn("habit:"+i,esc(text),checked?"habit ok":"habit",checked?"done":"plus"),
      edit?btn("rename:"+i,"Editar","","edit"):"");
  }).join(""));
}
function home(){
  const [current,best]=streak(),lessonDone=data.psychLogs[today]?.done;
  const trained=data.physicalLogs.some(r=>r.date===today);
  const ratios=[+trained*100,pct(...academicScore()),+!!lessonDone*100,pct(checks().length,6)];
  return `<div class="rings">${ratios.map((p,i)=>btn("go:"+(i===3?5:i+1),ring(p)+["Físico","Académico","Psicológico","Hábitos"][i],"stat")).join("")}</div>
    <div class="columns"><div>${panel("Plan de hoy",
    line(trained?"Entrenamiento registrado":"Entrenamiento físico",btn("record","Registrar","primary","plus"))+
    line(DATOS.psicologicos[promptId][0],btn("go:3",lessonDone?"Lección hecha":"Iniciar lección",lessonDone?"ok":"","brain")))}
    ${agenda(true)}</div><div>${panel("Racha de disciplina",`<div class="streak">${icon("flame",32)} ${current} ${current===1?"día":"días"}</div>
    <p>Mejor racha · ${best} días</p><small>Completa la lección psicológica o el quiz mixto. Cada fecha suma un solo día.</small>`)}${habits()}</div></div>`;
}
function topicCard(t){
  const entry=progress(t);
  return `<article><b>${materias[t.m]}</b><h4>${t.title}</h4>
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
      <h4>${t.title}</h4>${t.practice?"<small>Práctica complementaria sin adelantar repasos</small>":""}</div>
    <div class="actions">${btn("copy:"+t.id,"Copiar prompt de quiz","","copy")}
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
    `<h4 class="period">Refuerzo del día</h4>`+
    (reviews.map((t,i)=>studyBlock(t,i)).join("")||
     "<small>Sin repasos adicionales pendientes. Los intervalos son de 3, 7 y 14 días desde cada sesión.</small>");
}
function mixedCard(){
  const history=Object.entries(data.mixedQuizzes||{}).sort(([a],[b])=>b.localeCompare(a))
    .flatMap(([day,entries])=>Object.entries(entries).map(([key,quiz])=>
      line(esc(day)+" · "+esc(key.replace("-"," ")),quiz.topics.length+" temas")));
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
    cloud.change(data);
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
  const filtered=topics.filter(t=>(!filters.subject||filters.subject===t.m+1)&&
    (!filters.state||states[filters.state]===topicStatus(t))&&normalize(t.title).includes(normalize(filters.search)));
  return school.prioridad.map(m=>{
    const list=filtered.filter(t=>t.m===m),all=topics.filter(t=>t.m===m);
    if(!list.length)return "";
    return `<details ${filters.search||filters.subject||filters.state?"open":""}><summary>${materias[m]} · ${list.length}
      ${bar(all.filter(progress).length,all.length)}</summary>${list.map(topicCard).join("")}</details>`;
  }).join("")||"<p>No hay temas con estos filtros.</p>";
}
function academic(){
  return agenda()+'<div id="catalog">'+panel("Temario por prioridad",`<p>Las barras muestran la proporción de temas estudiados en cada materia.</p>
    <input type="search" id="search" aria-label="Buscar tema" placeholder="Buscar tema" value="${esc(filters.search)}">
    <div class="pair"><label>Materia<select id="subject">${options(["Todas",...materias],filters.subject)}</select></label>
    <label>Estado<select id="state">${options(["Todos","Pendiente","Refuerzo hoy","Estudiado","Dominado"],filters.state)}</select></label></div>
    <div id="results">${results()}</div>`)+"</div>";
}
function psychEntry(){
  return data.psychLogs[today]??={done:false,promptId,note:"",doneAt:null};
}
function psychological(){
  const entry=data.psychLogs[today],lesson=DATOS.psicologicos[promptId];
  return panel(lesson[0],`<ol class="steps"><li>Revisa el prompt de hoy.</li><li>Pulsa «Copiar prompt».</li>
    <li>Pégalo en ChatGPT o Gemini y resuélvelo.</li><li>Pulsa «Lección hecha».</li></ol>
    <blockquote>${lesson[1]}</blockquote>${btn("psy","Copiar prompt","","copy")}
    <label>Nota personal (opcional)<textarea maxlength="3000" id="note">${esc(entry?.note)}</textarea></label>
    ${btn("lesson","Lección hecha",entry?.done?"ok":"primary","done")}`)+
    panel("Historial de lecciones",Object.entries(data.psychLogs).filter(([,v])=>v.done).sort(([a],[b])=>b.localeCompare(a))
      .map(([d,v])=>line(d+" · "+DATOS.psicologicos[v.promptId][0],esc(v.note)||icon("done"))).join("")||"Tu primera lección completada aparecerá aquí.");
}
function requirements(){
  return data.requirements[school.id]??=Object.entries(school.requisitos).flatMap(([group,list])=>
    list.map(text=>({group,text,done:false,note:""})));
}
function checklist(){
  if(tracking)return intakeTabs()+documentsView();
  const req=requirements();
  return intakeTabs()+panel(school.nombre,`<p>${school.perfil}</p><p>${reference}</p>
    <a target="_blank" rel="noopener" href="${school.url}">Consultar portal oficial ↗</a>${bar(req.filter(r=>r.done).length,req.length)}
    ${btn("edit","Añadir requisito","primary","plus")}`)+
    [...new Set(req.map(r=>r.group))].map(g=>panel(esc(g),req.map((r,i)=>r.group===g?
      line(btn("req:"+i,esc(r.text),"habit "+(r.done?"ok":""),r.done?"done":"plus")+
      (r.note?`<p>${esc(r.note)}</p>`:""),btn("edit:"+i,"Editar","","edit")):"").join(""))).join("");
}
// Las etapas, los documentos y las notas se conservan por escuela.
function admission(){
  data.admissions??={};
  return data.admissions[school.id]??={
    stages:etapasIngreso.map(()=>({status:0,date:"",note:""})),
    documents:[...documentosBase,...documentosEscuela[school.id]].map(text=>({text,done:false})),
    medical:[...preparacionMedica,revisionPorFuerza[school.f]].map(text=>({text,done:false})),
    updates:""
  };
}
function intakeTabs(){
  return `<div class="tabs intake">
    <button type="button" data-act="tab:0" aria-pressed="${!tracking}">Requisitos</button>
    <button type="button" data-act="tab:1" aria-pressed="${tracking}">Documentos y Seguimiento</button>
  </div>`;
}
function stepsHTML(){
  const a=admission();
  return panel("Seguimiento del proceso de ingreso",`<p>${school.id} · ${fuerzas[school.f]} ${esc(data.profile.specialty)}</p>
    <small>Orden orientativo. Ajusta los estados según la comunicación de tu escuela.</small>
    <div class="timeline">${a.stages.map((s,i)=>`<article data-progress="${s.status}">
      <h4>${i+1}. ${etapasIngreso[i]}</h4>
      <div class="pair"><label>Estado<select data-stage="${i}" name="status">${options(estadosIngreso,s.status)}</select></label>
      <label>Fecha<input type="date" name="date" data-stage="${i}" value="${esc(s.date)}"></label></div>
      <label>Nota (opcional)<input type="text" name="note" maxlength="600" data-stage="${i}" value="${esc(s.note)}"></label>
    </article>`).join("")}</div>`);
}
function listHTML(key){
  const items=admission()[key];
  return bar(items.filter(item=>item.done).length,items.length)+items.map((r,i)=>
    line(btn(key+":"+i,esc(r.text),"habit "+(r.done?"ok":""),r.done?"done":"plus"),
      key==="documents"&&r.custom?btn("custom:"+i,"Editar","","edit"):"")).join("");
}
function documentsView(){
  const a=admission(),medicalGroup=Object.keys(school.requisitos).at(-1);
  const warnings=requirements().filter(r=>r.group===medicalGroup);
  return `<div class="admissions">${stepsHTML()}
    ${panel("Documentos importantes · "+school.id,
      `<small>Comprueba qué documentos y formatos exige tu convocatoria.</small>${listHTML("documents")}
       ${btn("custom","Añadir documento","","plus")}`)}
    ${panel("Ficha médica y causales inhabilitantes",`<p>Información referencial — confirmar siempre con la convocatoria oficial vigente</p>
      <small>Registra la preparación, sin anotar diagnósticos ni resultados clínicos. El estado de la ficha se actualiza en la etapa 5.</small>
      ${listHTML("medical")}
      <h4>Posibles causas de inhabilitación</h4><ul class="warnings">${warnings.map(r=>`<li>${esc(r.text)}</li>`).join("")}</ul>
      <small>La evaluación individual corresponde al equipo médico de la institución.</small>`)}
    ${panel("Actualizaciones y notas de convocatoria",`<a target="_blank" rel="noopener" href="${school.url}">Consultar portal oficial ↗</a>
      <label>Fechas, enlaces y anuncios<textarea id="updates" maxlength="5000" placeholder="Escribe las novedades de tu proceso…">${esc(a.updates)}</textarea></label>`)}
    </div>`;
}
function bindAdmissions(){
  const host=$(".admissions");
  if(!host)return;
  host.oninput=event=>{
    const input=event.target, a=admission();
    if(input.id==="updates")a.updates=input.value;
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
    cloud.change(data);
  };
}
function personal(){
  const days=Array.from({length:14},(_,i)=>shift(today,i-13));
  return panel("Cuenta y ajustes",`<p>${esc(data.profile.fullName)} · ${school.id} ${data.profile.specialty}</p>
    <div class="actions">${btn("profile","Editar perfil","primary","edit")}${btn("logout","Cerrar sesión","","left")}</div>`)+
    habits(true)+panel("Últimos 14 días",`<div class="history">${days.map(d=>{
      const n=data.habits.checks[d]?.length||0;
      return `<div class="${n===6?"ok":""}"><small>${d.slice(8)}/${d.slice(5,7)}</small>${n}/6</div>`;
    }).join("")}</div>`)+panel("Respaldo personal",`<p>La nube sincroniza tu progreso. Si lo deseas, conserva una copia privada.</p>
    <div class="actions">${btn("export","Exportar respaldo (JSON)")}${btn("import","Importar respaldo (JSON)")}</div>`);
}

// Marcas físicas. El valor de la prueba de 3000 m se conserva en segundos enteros.
const unitValue=(n,i)=>i===1?clock(n):n+" "+unidades[i];
function score(i){
  const values=data.physicalLogs.filter(r=>r.type===i).map(r=>r.value);
  const best=values.length?values.reduce((a,b)=>i===1?Math.min(a,b):Math.max(a,b)):0;
  const target=data.physicalTargets[i],delta=i===1?best-target:target-best;
  const done=best>0&&delta<=0;
  const pair=i===1&&best?[target,best]:[best,target];
  return {best,target,done,pair,message:done?"Meta alcanzada":!best?"Sin registros":
    (i===1?"Reduce "+clock(delta):"Faltan "+unitValue(delta,i))+" · En progreso"};
}
function chart(){
  const rows=data.physicalLogs.filter(r=>r.type===metric).sort((a,b)=>a.date.localeCompare(b.date));
  const select=`<select id="metric" aria-label="Filtrar evolución por prueba">${options(pruebas,metric)}</select>`;
  if(!rows.length)return panel("Evolución",select+line("Aún no hay marcas para esta prueba.",btn("record","Registrar","","plus")));
  const values=rows.map(r=>r.value),max=values.reduce((a,b)=>Math.max(a,b)),min=values.reduce((a,b)=>Math.min(a,b));
  const points=values.map((v,i)=>[rows.length===1?300:12+i*576/(rows.length-1),max===min?70:124-108*(v-min)/(max-min)]);
  return panel("Evolución",select+`<svg viewBox="0 0 600 146" class="plot" role="img" aria-label="Evolución por entrenamiento de ${pruebas[metric]}">
    <path d="M10 16H590 M10 70H590 M10 124H590" stroke="currentColor" opacity=".15"/>
    <polyline fill="none" stroke="currentColor" stroke-width="2.5" points="${points.join(" ")}"/>
    ${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor"><title>${rows[i].date} · ${unitValue(values[i],metric)}</title></circle>`).join("")}</svg>`+
    line(rows[0].date+" · "+unitValue(values[0],metric),rows.at(-1).date+" · "+unitValue(values.at(-1),metric)));
}
function physical(){
  return panel("Entrenamiento",`<div class="actions">${btn("record","Agregar registro","primary","plus")}
    ${btn("gpx","Importar GPX","","chart")}${btn("gps","GPS en vivo","","gps")}</div><p>${reference}</p>`)+
    `<div class="targets">${pruebas.map((p,i)=>{
      const s=score(i);
      return panel(p,line(`<strong>${s.best?unitValue(s.best,i):"—"}</strong> / ${unitValue(s.target,i)}`,ring(pct(...s.pair)))+
        bar(...s.pair)+line(`<span class="${s.done?"ok":""}">${s.message}</span>`,btn("goal:"+i,"Meta","","edit")));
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
    cloud.change(data);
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
    if(!live)toast("Registro añadido");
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
  const doc=new DOMParser().parseFromString(text,"application/xml");
  if(doc.querySelector("parsererror"))throw Error();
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
  if(meters<1||meters>10000000)throw Error();
  const durationSec=last>first?Math.round((last-first)/1000):null;
  return {date:Number.isFinite(first)?iso(new Date(first)):now(),type:0,value:Math.floor(meters),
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
  record(undefined,{date:iso(new Date(run.start)),type:0,value:Math.floor(run.meters),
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
      if(backup.user_id!==owner||!valid(backup.data))throw Error();
      if(confirm("¿Sustituir el perfil y el progreso de esta cuenta por los del respaldo?")){
        data=backup.data;commit("Respaldo restaurado");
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
    document.body.append(field);
    field.value=text;field.select();
    const success=document.execCommand("copy");
    field.remove();
    if(!success)return prompt("Copia el prompt",text);
  }
  if(session===owner)toast("Prompt copiado");
}
function show(d,id){
  if(owner!==id)clear();
  if(editor.open&&!tracker)editor.close();
  data=d;owner=id;
  render();
}
function commit(message){
  cloud.change(data);
  render();
  if(message)toast(message);
}
function render(){
  const openSubjects=[...root.querySelectorAll("#results details")].map(el=>el.open);
  today=now();
  school=escuelas[data.profile.schoolId];
  document.documentElement.dataset.force=forceIds[school.f];
  schedule();
  const name=esc(data.profile.fullName.split(/\s+/)[0]),track=esc(data.profile.specialty);
  const photo=[school.photo,"assets/escuelas/run.webp","assets/escuelas/books.webp","assets/escuelas/chess.webp",school.photo,"assets/escuelas/notes.webp"][page];
  const summary=`${fuerzas[school.f]} · ${school.categoria}${track?" · "+track:""}`;
  root.innerHTML=`<div class="shell"><aside>${brand}
    <div class="unit">${crest(school)}<div>${school.id}<small>${school.categoria}</small></div></div>
    <nav aria-label="Secciones">${pages.map((p,i)=>btn("go:"+i,p,page===i?"selected":"",icons[i])).join("")}</nav>
    ${btn("logout","Cerrar sesión","exit","left")}</aside>
    <main class="dashboard"><header><strong>${pages[page]}</strong><button id="sync" data-act="sync" aria-live="polite"></button></header>
    <section class="hero" style="--photo:url('${photo}')">${crest(school)}
    <div><b>${school.id} · ${summary}</b><h2>${page?pages[page]:"Hola, "+name}</h2>
    ${school.nombre}<p>${school.lema}</p></div></section>
    <h3 class="date">${fmt(today)}</h3>${[home,physical,academic,psychological,checklist,personal][page]()}</main></div>`;
  loadLogos();
  root.querySelectorAll("#results details").forEach((el,i)=>{
    if(openSubjects[i])el.open=true;
  });
  bindSchedule();
  bindAdmissions();
  status(...cloud.badge());
  if($("#metric"))$("#metric").onchange=e=>{metric=e.target.selectedIndex;render()};
  if($("#note"))$("#note").oninput=e=>{psychEntry().note=e.target.value;cloud.change(data)};
  if($("#search"))for(const key of ["search","subject","state"]){
    $("#"+key).oninput=e=>{
      filters[key]=key==="search"?e.target.value:+e.target.value;
      $("#results").innerHTML=results();
    };
  }
}
function profile(){
  const originalTargets=[...data.physicalTargets];
  modal("Cuenta y escuela",`${fullInput(data.profile.fullName)}<div id="choice"></div>
    <label class="check"><input type="checkbox" name="renew"> Actualizar mis metas con las de la escuela elegida</label>
    <p>Si dejas la casilla vacía conservarás tus metas. Tus historiales se mantienen y cada escuela conserva su lista de requisitos.</p>`,o=>{
    const p=selected(o.full.trim());
    if(!validProfile(p)||!/\S\s+\S/.test(p.fullName))return "Indica nombre, apellido y escuela.";
    data.profile=p;
    data.physicalTargets=o.renew?[...escuelas[p.schoolId].metas]:originalTargets;
  });
  const selected=picker($("#choice"),data.profile);
}
function action(e){
  const button=e.target.closest("[data-act]");
  if(!button)return;
  const [op,arg]=button.dataset.act.split(":"),i=Number(arg);
  if(op==="close"){stopGPS();editor.close();return}
  if(op==="logout")return cloud.logout();
  if(op==="sync")return cloud.retry();
  if(!data)return;
  if(now()!==today&&!editor.open)render();
  const t=topics.find(t=>t.id===arg);
  switch(op){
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
    case "medical":
    case "documents":{
      const item=admission()[op][i];
      item.done=!item.done;
      break;
    }
    case "custom":{
      const docs=admission().documents,entry=docs[i];
      return modal(entry?"Editar documento":"Añadir documento",
        `<label>Documento<input required name="text" maxlength="240" value="${esc(entry?.text)}"></label>`,o=>{
          if(!o.text.trim())return "Escribe el nombre del documento.";
          if(entry)entry.text=o.text.trim();
          else docs.push({text:o.text.trim(),done:false,custom:true});
        },entry?"":"Añadir");
    }
    case "habit":
      data.habits.checks[today]=checks().includes(i)?checks().filter(x=>x!==i):[...checks(),i];break;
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
    case "psy":return copy(DATOS.psicologicos[promptId][1]+" Adáptalo a "+school.id+" "+data.profile.specialty+". Haz una pregunta por turno y dame retroalimentación al final.");
    case "copy":if(t)return copy(quizPrompt(t));return;
    case "learn":if(!t)return;learn(t);break;
    case "req":requirements()[i].done=!requirements()[i].done;break;
    case "edit":{
      const r=requirements()[i]||{group:"Mis requisitos",text:"",done:false};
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
    case "del":if(!confirm("¿Eliminar esta marca y recalcular el progreso?"))return;data.physicalLogs.splice(i,1);break;
    case "gps":return gps();
    case "finish":return finish();
    case "gpx":case "import":return file(op==="gpx");
    case "profile":return profile();
    case "export":{
      const a=document.createElement("a");
      a.download="MaynerOps-"+school.id+"-"+today+".json";
      a.href=URL.createObjectURL(new Blob([JSON.stringify({user_id:owner,data},null,2)],{type:"application/json"}));
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return;
    }
    default:return;
  }
  commit();
}
editor.onclick=root.onclick=action;
editor.addEventListener("cancel",()=>{stopGPS();if(data)render()});
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&tracker)lockScreen(tracker);
});
setInterval(()=>{if(data&&today!==now()&&!editor.open)render()},15000);
cloud.connect({login,loading,clear,setup,valid,validProfile,blank,status,show,failure,toast});
})();
