"""Prueba local con Playwright y un doble en memoria. No usa la API remota."""
import os
from playwright.sync_api import sync_playwright

SDK = """
let session=null;
window.row=JSON.parse(localStorage.getItem("testRow")||"null");
const client={
 auth:{
  onAuthStateChange(){},
  getSession:async()=>({data:{session}}),
  signInWithPassword:async()=>({data:{session:session={user:{id:"test",user_metadata:{
    profile:{fullName:"Perfil Prueba",schoolId:"ESMENA",specialty:"Cubierta"}
  }}}}}),
  signOut:async()=>{session=null;return {}}
 },
 from(table){
  if(table!=="user_progress")throw Error(table);
  return {
   select(){return this},
   eq(key,v){this[key]=v;return this},
   update(v){this.payload=v;return this},
   upsert(v){this.payload=v;this.inserted=true;return this},
   async maybeSingle(){
    if(this.payload){
      if(this.inserted?window.row:window.row.updated_at!==this.updated_at)return {data:null};
      window.row=structuredClone(this.payload);
      localStorage.setItem("testRow",JSON.stringify(window.row));
    }
    return {data:structuredClone(window.row)}
   }
  }
 }
};
window.supabase={createClient:()=>client};
"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    page = browser.new_page(viewport={"width":360,"height":800},service_workers="block")
    page.set_default_timeout(4000)
    errors=[]
    page.on("pageerror",lambda error: (errors.append(str(error)),print("ERROR",error.stack)))
    def route(r):
        if "cdn.jsdelivr.net" in r.request.url:
            r.fulfill(content_type="application/javascript",body=SDK)
        elif r.request.url.startswith(("http://127.0.0.1:3000/","chrome://","chrome-extension://")):
            r.continue_()
        elif "fonts.googleapis.com" in r.request.url:
            r.fulfill(content_type="text/css",body="")
        else:
            print("Solicitud bloqueada en la prueba",r.request.url[:100])
            r.abort()
    page.route("**/*",route)
    console=[]
    page.on("console",lambda msg:console.append(msg.text) if msg.type=="error" else None)
    page.goto("http://127.0.0.1:3000/")
    def act(key):
        page.locator('[data-act="'+key+'"]').first.click()
    def save():
        page.locator("#editor form button.primary").last.click()
    def login():
        assert "ESMENA" not in page.inner_text("body")
        page.fill("#email","test@example.org")
        page.fill("#pass","123456")
        page.click("#enter")
        page.wait_for_selector(".hero")
    def state():
        return page.evaluate('JSON.parse(localStorage.getItem("maynerops_v2_test")).data')
    def fits():
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),page.evaluate("Array.from(document.querySelectorAll('*')).filter(x=>x.getBoundingClientRect().right>innerWidth).map(x=>x.className).slice(0,12)")
    act("help")
    assert "ESMENA" not in page.inner_text("body")
    page.fill("#helpSearch","GPS")
    assert "Strava" in page.inner_text("#answers")
    page.keyboard.press("Escape")
    login()
    for width in [360,768,900,1280,1920]:
        page.set_viewport_size({"width":width,"height":840})
        for n in range(7):
            page.keyboard.press(str(n+1))
            fits()
            if n==4:
                act("tab:1")
                fits()
                act("tab:0")
    page.set_viewport_size({"width":360,"height":800})
    act("go:1")
    with page.expect_file_chooser() as picker:
        act("gpx")
    picker.value.set_files({"name":"ruta.gpx","mimeType":"application/gpx+xml","buffer":b'<gpx><trk><trkseg><trkpt lat="0" lon="0"/><trkpt lat="0" lon="0.01"/></trkseg></trk></gpx>'})
    page.wait_for_selector("#editor[open]")
    assert page.input_value('[name="value"]')=="1111"
    assert "tiempos" in page.inner_text("#editor")
    act("close")
    act("record")
    page.fill('[name="value"]',"3100")
    save()
    assert "96.3%" in page.inner_text(".targets") and "Faltan 119 m" in page.inner_text(".targets")
    act("goal:0")
    page.fill('[name="value"]',"0")
    save()
    assert page.locator("#editor").is_visible() and "NaN" not in page.inner_text(".targets")
    page.fill('[name="value"]',"3875")
    save()
    act("tip:rest")
    assert "racha" in page.inner_text("#editor")
    act("close")
    act("go:0")
    for i in range(4):
        act("habit:"+str(i))
    act("habit:0")
    page.click("#toast button")
    act("go:6")
    original=state()["activeEnrollmentId"]
    for force,school in [("0","ESMIL"),("1","ESMENA")]:
        act("addEnrollment")
        page.select_option("#force",force)
        page.click('[data-id="'+school+'"]')
        save()
        assert state()["activeEnrollmentId"]!=original
        assert not state()["enrollments"][state()["activeEnrollmentId"]]["physicalLogs"]
    assert len(state()["enrollments"])==3
    assert page.locator("#content article .meter").all_inner_texts()==["20%","0%","0%"]
    act("openEnrollment:"+original)
    assert state()["enrollments"][original]["physicalLogs"][0]["value"]==3100
    act("go:2")
    page.keyboard.press("/")
    assert page.evaluate("document.activeElement.id")=="search"
    page.select_option("#subject","8")
    assert page.locator("#results article").count()==5
    act("questions")
    page.fill('[name="questions"]','[{}]')
    save()
    assert "Revisa" in page.inner_text("#editor .validation")
    page.fill('[name="questions"]',page.locator('[name="questions"]').get_attribute("placeholder"))
    save()
    act("customQuiz")
    page.get_by_text("48",exact=True).click()
    page.click("#nextQuestion")
    act("close")
    act("retryQuiz")
    page.get_by_text("56",exact=True).click()
    page.click("#nextQuestion")
    act("close")
    assert not state()["enrollments"][original]["wrongQuestions"]
    act("pomo")
    act("focus:25")
    page.click("#pause")
    assert "Reanudar" in page.inner_text("#pause")
    page.click("#pause")
    page.evaluate("window.realNow=Date.now;Date.now=()=>window.realNow()+1501000")
    page.wait_for_function('document.querySelector("#phase").textContent==="Descanso"')
    assert state()["enrollments"][original]["pomodoroSessions"]==1
    page.evaluate("Date.now=window.realNow")
    act("close")
    act("mixDone")
    act("go:4")
    act("tab:1")
    act("custom:0")
    page.fill('[name="expiry"]',"2020-01-01")
    save()
    assert page.locator(".danger").count()>=2
    act("pdf:0")
    assert "esmena/" in page.locator("iframe").get_attribute("src")
    act("close")
    act("dayD:0")
    act("custom")
    page.fill("#editor [name=text]","Certificado de prueba")
    save()
    page.locator('[data-act^="discard:"]').click()
    page.click("#toast button")
    assert "Certificado de prueba" in page.inner_text("#content")

    act("go:3")
    act("attention")
    page.evaluate("""() => {
        const cells=Array.from(document.querySelectorAll('.matrix button'));
        cells.find(el=>cells.filter(x=>x.textContent===el.textContent).length===1).click();
        Date.now=()=>window.realNow()+61000;
    }""")
    page.wait_for_function('!document.querySelector(".matrix")')
    page.evaluate("Date.now=window.realNow")
    assert state()["enrollments"][original]["attentionBestScore"]==1
    act("close")
    act("lesson")
    act("go:0")
    act("share")
    assert page.locator("canvas").count()==1
    act("close")
    page.wait_for_selector("#sync[data-state=saved]")
    page.reload()
    login()
    assert len(state()["enrollments"])==3
    page.evaluate("""()=>{
      const other=Object.values(window.row.data.enrollments).find(x=>x.schoolId==='esmil');
      other.label="Cambio remoto";
      window.row.data.writeId="remote1";
      window.row.updated_at=new Date(Date.now()+5000).toISOString()
    }""")
    act("habit:0")
    page.wait_for_selector("#sync[data-state=saved]")
    assert any(e["label"]=="Cambio remoto" for e in state()["enrollments"].values())
    act("go:6")
    act("label:"+original)
    page.fill('[name="text"]',"Etiqueta local")
    page.evaluate("""()=>{
      window.row.data.enrollments[window.row.data.activeEnrollmentId].label="Etiqueta remota";
      window.row.data.writeId="remote2";
      window.row.updated_at=new Date(Date.now()+10000).toISOString()
    }""")
    save()
    page.wait_for_selector('[data-act="cloudVersion"]')
    page.on("dialog",lambda d:d.accept())
    act("cloudVersion")
    page.wait_for_selector("#sync[data-state=saved]")
    assert state()["enrollments"][original]["label"]=="Etiqueta remota"
    act("go:5")
    page.locator('.dashboard [data-act="logout"]').click()
    page.wait_for_selector("#auth")
    assert "ESMENA" not in page.inner_text("body")
    assert page.locator("html").get_attribute("data-force")=="neutral"
    assert not errors,errors
    assert not console,console
    print("OK · pantallas, progresos, físico, quiz, documentos, conflicto y salida")
    browser.close()
