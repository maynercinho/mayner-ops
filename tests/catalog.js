// Ejecutar desde la raíz con node tests/catalog.js, sin dependencias.
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const {webcrypto}=require("node:crypto");
const listeners={addEventListener(){}};
const context=vm.createContext({document:listeners,window:listeners,structuredClone,crypto:webcrypto});
const run=code=>vm.runInContext(code,context);
for(const file of ["datos.js","auth.js"])run(fs.readFileSync(file,"utf8"));
const manifest=JSON.parse(fs.readFileSync("assets/documentos/manifest.json"));
const read=expr=>JSON.parse(JSON.stringify(run(expr)));
assert.ok(run("bancoBase.length")>=40);
assert.ok(run("DATOS.psicologicos.length")>=24);
assert.equal(run("Object.keys(escuelas).length"),8);
for(const s of read("Object.values(escuelas)")){
  assert.ok(fs.existsSync(s.photo)&&fs.existsSync(s.logo));
  const id=s.id.toLowerCase();
  const docs=read(`linkedFiles("${id}")`);
  assert.ok(docs.length>=4);
  assert.deepEqual(docs,manifest.filter(x=>x.schoolId===id));
  for(const f of docs){
    assert.match(f.path,/^assets\/documentos\/[a-z]+\/[a-z0-9-]+\.pdf$/);
    assert.equal(fs.readFileSync(f.path).subarray(0,5).toString(),"%PDF-");
  }
  const topics=read(`syllabus(escuelas.${s.id},"")`);
  assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
  assert.equal(topics.filter(t=>t.title.startsWith("Cálculo")).length,5);
  assert.ok(topics.every(t=>t.subtopics.length>=2&&t.subject&&t.sourceRef&&t.priority));
}
const v1={
  schemaVersion:1,profile:{fullName:"A B",schoolId:"ESMENA",specialty:"Máquinas"},
  physicalLogs:[{date:"2025-03-24",value:3100}],requirements:{ESMENA:[{text:"Registro",done:true}]},
  admissions:{ESMIL:{documents:[{text:"Pendiente",done:false}],updates:"Confirmar"}},
  academicProgress:{"0-1":{status:"Estudiado"}},psychLogs:{},clientUpdatedAt:"2025-03-25T00:00:00.000Z"
};
const migrated=read(`migrateProgress(${JSON.stringify(v1)})`);
assert.equal(migrated.activeEnrollmentId,"esmena-legacy");
const student=migrated.enrollments["esmena-legacy"];
assert.equal(student.specialty,"Máquinas");
assert.deepEqual(student.academicProgress,v1.academicProgress);
assert.deepEqual(student.physicalLogs,v1.physicalLogs);
assert.deepEqual(student.requirements.items,[{id:"req-0",...v1.requirements.ESMENA[0]}]);
assert.equal(migrated.enrollments["esmil-legacy"].convocatoriaNotes,"Confirmar");
assert.equal(migrated.enrollments["esmil-legacy"].physicalLogs.length,0);
assert.deepEqual(read(`migrateProgress(${JSON.stringify(migrated)})`),migrated);
const old=read('migrateProgress({schemaVersion:2,account:{fullName:"A B"},activeEnrollmentId:"ESMIL",enrollments:{esmil:{documents:{}},esma:{}}})');
assert.equal(old.activeEnrollmentId,"esmil-legacy");
assert.equal(old.enrollments[old.activeEnrollmentId].processTimeline.length,7);
assert.throws(()=>run("migrateProgress({schemaVersion:3})"));
assert.throws(()=>run('migrateProgress({schemaVersion:2,enrollments:{esmil:{enrollmentId:"constructor"}}})'));
console.log("OK · catálogo, documentos, migraciones y aislamiento");
const merge=(base,local,remote)=>read(`mergeProgress(${[base,local,remote].map(x=>JSON.stringify(x)).join(",")})`);
const l=structuredClone(migrated),r=structuredClone(migrated);
const sid="esmena-legacy";
l.enrollments[sid].label="Nuevo nombre";
r.enrollments["esmil-legacy"].targetDate="2027-01-05";
l.enrollments[sid].documents[1].done=true;
r.enrollments[sid].documents[0].done=true;
const m=merge(migrated,l,r);
assert.equal(m.enrollments[sid].label,"Nuevo nombre");
assert.equal(m.enrollments["esmil-legacy"].targetDate,"2027-01-05");
assert.ok(m.enrollments[sid].documents.slice(0,2).every(d=>d.done));
r.enrollments[sid].label="Cambio incompatible";
assert.equal(merge(migrated,l,r),null);
for(const f of manifest)assert.ok(fs.statSync(f.path).size>1024);
const swEvents={};
const sw=vm.createContext({self:{registration:{scope:"https://example.org/mayner-ops/"},addEventListener:(k,v)=>swEvents[k]=v},URL});
vm.runInContext(fs.readFileSync("sw.js","utf8"),sw);
for(const url of ["https://ptxmyaqcqhqwkhwmhjob.supabase.co/auth/v1/token","https://example.org/mayner-ops/?code=secret"]){
  swEvents.fetch({request:new Request(url),respondWith:()=>assert.fail("Solicitud de autenticación interceptada")});
}
console.log("OK · combinación por id, conflictos y excepciones PWA");
const app=fs.readFileSync("app.js","utf8");
const excerpt=(start,end)=>app.slice(app.indexOf(start),app.indexOf(end,app.indexOf(start)));
run(excerpt("const pad=","const uuid=")+excerpt("function pct(","function bar(")+excerpt("const unitValue=","function chart("));
assert.equal(run('getLocalDateKey(new Date("2026-07-05T04:59:59Z"))'),"2026-07-04");
assert.equal(run('getLocalDateKey(new Date("2026-07-05T05:00:00Z"))'),"2026-07-05");
assert.equal(run('shift("2024-02-28",1)'),"2024-02-29");
assert.equal(run('pct(3100,3219)'),96.3);
assert.equal(run('pct(1,0)'),0);
assert.equal(run('pct(Infinity,100)'),0);
assert.equal(run('pct(99999,100000)'),99.9);
const result=read('score(0,{physicalLogs:[{type:0,value:3100}],physicalTargets:[3219]})');
assert.equal(result.done,false);
assert.match(result.message,/Faltan 119 m/);
assert.equal(run('score(1,{physicalLogs:[{type:1,value:901}],physicalTargets:[3219,900]}).done'),false);
assert.equal(run('score(1,{physicalLogs:[{type:1,value:900}],physicalTargets:[3219,900]}).done'),true);
const html=fs.readFileSync("index.html","utf8");
const css=fs.readFileSync("styles.css","utf8");
const pwa=JSON.parse(fs.readFileSync("manifest.json","utf8"));
const paths=[...html.matchAll(/(?:href|src)="([^"]+)"/g),...css.matchAll(/url\("([^"]+)"\)/g)]
  .map(m=>m[1]).filter(v=>!v.startsWith("https:")&&!v.startsWith("data:"));
for(const path of [...paths,...pwa.icons.map(i=>i.src),...Object.values(read("escuelas")).flatMap(s=>[s.photo,s.logo])]){
  assert.ok(!path.startsWith("/")&&path===path.toLowerCase()&&fs.existsSync(path.split("?")[0]),path);
}
assert.doesNotMatch(app+html+css,/(?:src|href)=["']\/|url\(["']?\//);
console.log("OK · fechas de Ecuador, exactitud física y rutas relativas");
const oldQuizzes=read(`migrateProgress(${JSON.stringify({...v1,mixedQuizzes:{"2025-02-12":{
  ESMIL:{topics:["0-1"]},"ESMENA-Cubierta":{topics:["0-2"]},"ESMENA-Máquinas":{topics:["0-3"]}
}}})})`);
assert.equal(Object.keys(oldQuizzes.enrollments).length,3);
assert.ok(Object.values(oldQuizzes.enrollments).every(v=>Object.keys(v.mixedQuizzes["2025-02-12"]).length===1));
run(excerpt("const training=","const checks="));
run('var today="2026-07-06"');
assert.equal(run('streak({psychLogs:{"2026-07-03":{done:true}},trainingPlan:{5:4,6:4},physicalLogs:[{date:today}]})[0]'),2);
assert.equal(run('streak({psychLogs:{"2026-07-03":{done:true}},trainingPlan:{5:1,6:4},physicalLogs:[{date:today}]})[0]'),1);
console.log("OK · historial de quizzes por especialidad y descansos protegidos");
