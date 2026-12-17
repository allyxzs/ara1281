// pagina.ts — trilingual pink glass dashboard (EN default, PT, ES).
// Hero component: a health-score gauge + the bottleneck list of the
// long, decision-free meetings. Every UI string comes from DICIONARIOS;
// all three languages share the exact same key set (tests/i18n.test.ts).
// Preference saved in localStorage; English is the default.

export const DICIONARIOS = {
  en: {
    title: "Meeting Consultant",
    subtitle: "Diagnoses bottlenecks in your meetings — too long, too many people, no agenda, no decision — and prices the fix.",
    pill: "Meeting clinic · local only",
    heroTitle: "Health of your meeting diet",
    heroHint: "Average score of the meetings below. The bottleneck list shows what drags it down.",
    avgHealth: "Average health", costMonth: "Cost / month", savingsMonth: "Potential savings / month",
    bottleneckTotal: "Bottlenecks found", personHours: "Person-hours / month",
    meetings: "Meetings under the microscope", health: "Health",
    duration: "Duration", participants: "Participants", agenda: "With agenda",
    decisions: "Decisions", delay: "Avg. delay", minutes: "Minutes",
    yes: "yes", no: "no", recurring: "recurring", oneOff: "one-off",
    costSession: "Cost / session", savingsSession: "Savings / session",
    suggested: "Suggested format", bottlenecks: "Bottlenecks",
    noBottlenecks: "No bottlenecks — lean meeting.",
    recommendations: "Recommendations, in priority order",
    worst: "Sickest meeting", healthiest: "Healthiest meeting",
    loadDemo: "Reload demo meetings",
    diagnoseTitle: "Diagnose your own meeting",
    diagnoseHint: "Type what you observe; nothing leaves this machine and no calendar is read.",
    fTitle: "Title", fDuration: "Duration (min)", fParticipants: "Participants",
    fAgenda: "Sessions with agenda (%)", fDecisions: "Decisions per session",
    fDelay: "Avg. late start (min)", fHourly: "Avg. cost per person-hour",
    fOccurrences: "Sessions / month", fRecurring: "Recurring",
    fMinutes: "Has minutes", fReviewed: "Reviewed recently",
    diagnose: "Diagnose meeting", result: "Diagnosis",
    error: "Could not diagnose. Check the values and try again.",
    loading: "Loading demo meetings…", score: "score", min: "min",
    band_healthy: "Healthy", band_watch: "Watch", band_stressed: "Stressed", band_critical: "Critical",
    sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    g_too_long: "Too long", g_too_many_people: "Too many people", g_no_agenda: "No agenda",
    g_no_decision: "No decision", g_recurring_unreviewed: "Recurring, never reviewed",
    g_late_start: "Late starts", g_no_minutes: "No minutes",
    rec_shorten: "Shorten it: default to 25/45 minutes and end on time.",
    rec_trim_invitees: "Trim invitees to the deciders; send notes to the rest.",
    rec_require_agenda: "Require a written agenda before accepting the invite.",
    rec_end_with_decisions: "End with named decisions, owners and deadlines — or cancel.",
    rec_review_recurring: "Review recurring series every quarter; kill the ones without a purpose.",
    rec_start_on_time: "Start on time regardless of latecomers; late minutes are person-minutes burned.",
    rec_write_minutes: "Write short minutes: decisions, owners, deadlines.",
    rec_try_async: "Try async: a written update replaces a big, decision-free meeting.",
    rec_keep_lean: "Keep it lean — this format is working.",
    limits: "Honest limits: this consultant only reasons over numbers you type. It reads no calendar, knows no one's real salary and its savings are arithmetic, not a promise. Demo meetings are fictional.",
    footer: "ARA 1281 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Consultor de Reuniões",
    subtitle: "Diagnostica gargalos nas suas reuniões — longa demais, gente demais, sem pauta, sem decisão — e precifica a correção.",
    pill: "Clínica de reuniões · só local",
    heroTitle: "Saúde da sua dieta de reuniões",
    heroHint: "Nota média das reuniões abaixo. A lista de gargalos mostra o que puxa a nota para baixo.",
    avgHealth: "Saúde média", costMonth: "Custo / mês", savingsMonth: "Economia potencial / mês",
    bottleneckTotal: "Gargalos encontrados", personHours: "Pessoas-hora / mês",
    meetings: "Reuniões no microscópio", health: "Saúde",
    duration: "Duração", participants: "Participantes", agenda: "Com pauta",
    decisions: "Decisões", delay: "Atraso médio", minutes: "Ata",
    yes: "sim", no: "não", recurring: "recorrente", oneOff: "única",
    costSession: "Custo / sessão", savingsSession: "Economia / sessão",
    suggested: "Formato sugerido", bottlenecks: "Gargalos",
    noBottlenecks: "Nenhum gargalo — reunião enxuta.",
    recommendations: "Recomendações, em ordem de prioridade",
    worst: "Reunião mais doente", healthiest: "Reunião mais saudável",
    loadDemo: "Recarregar reuniões da demo",
    diagnoseTitle: "Diagnostique sua própria reunião",
    diagnoseHint: "Digite o que você observa; nada sai desta máquina e nenhum calendário é lido.",
    fTitle: "Título", fDuration: "Duração (min)", fParticipants: "Participantes",
    fAgenda: "Sessões com pauta (%)", fDecisions: "Decisões por sessão",
    fDelay: "Atraso médio no início (min)", fHourly: "Custo médio por pessoa-hora",
    fOccurrences: "Sessões / mês", fRecurring: "Recorrente",
    fMinutes: "Tem ata", fReviewed: "Revisada recentemente",
    diagnose: "Diagnosticar reunião", result: "Diagnóstico",
    error: "Não foi possível diagnosticar. Confira os valores e tente de novo.",
    loading: "Carregando reuniões da demo…", score: "pontos", min: "min",
    band_healthy: "Saudável", band_watch: "Atenção", band_stressed: "Estressada", band_critical: "Crítica",
    sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    g_too_long: "Longa demais", g_too_many_people: "Gente demais", g_no_agenda: "Sem pauta",
    g_no_decision: "Sem decisão", g_recurring_unreviewed: "Recorrente, nunca revisada",
    g_late_start: "Começa atrasada", g_no_minutes: "Sem ata",
    rec_shorten: "Encurte: padrão de 25/45 minutos e termine no horário.",
    rec_trim_invitees: "Corte convidados até quem decide; mande a ata para o resto.",
    rec_require_agenda: "Exija pauta escrita antes de aceitar o convite.",
    rec_end_with_decisions: "Termine com decisões nomeadas, responsáveis e prazos — ou cancele.",
    rec_review_recurring: "Revise as séries recorrentes a cada trimestre; mate as sem propósito.",
    rec_start_on_time: "Comece no horário mesmo com atrasados; minuto de atraso é pessoa-minuto queimado.",
    rec_write_minutes: "Escreva ata curta: decisões, responsáveis, prazos.",
    rec_try_async: "Tente assíncrono: um informe escrito substitui reunião grande e sem decisão.",
    rec_keep_lean: "Mantenha enxuta — esse formato está funcionando.",
    limits: "Limites honestos: este consultor só raciocina sobre números que você digita. Não lê calendário, não sabe salário real de ninguém e a economia é aritmética, não promessa. As reuniões da demo são fictícias.",
    footer: "ARA 1281 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Consultor de Reuniones",
    subtitle: "Diagnostica cuellos de botella en tus reuniones — demasiado larga, demasiada gente, sin agenda, sin decisión — y pone precio a la corrección.",
    pill: "Clínica de reuniones · solo local",
    heroTitle: "Salud de tu dieta de reuniones",
    heroHint: "Nota media de las reuniones de abajo. La lista de cuellos de botella muestra qué la baja.",
    avgHealth: "Salud media", costMonth: "Costo / mes", savingsMonth: "Ahorro potencial / mes",
    bottleneckTotal: "Cuellos de botella hallados", personHours: "Personas-hora / mes",
    meetings: "Reuniones bajo el microscopio", health: "Salud",
    duration: "Duración", participants: "Participantes", agenda: "Con agenda",
    decisions: "Decisiones", delay: "Retraso medio", minutes: "Acta",
    yes: "sí", no: "no", recurring: "recurrente", oneOff: "única",
    costSession: "Costo / sesión", savingsSession: "Ahorro / sesión",
    suggested: "Formato sugerido", bottlenecks: "Cuellos de botella",
    noBottlenecks: "Sin cuellos de botella — reunión ligera.",
    recommendations: "Recomendaciones, en orden de prioridad",
    worst: "Reunión más enferma", healthiest: "Reunión más saludable",
    loadDemo: "Recargar reuniones de la demo",
    diagnoseTitle: "Diagnostica tu propia reunión",
    diagnoseHint: "Escribe lo que observas; nada sale de esta máquina y no se lee ningún calendario.",
    fTitle: "Título", fDuration: "Duración (min)", fParticipants: "Participantes",
    fAgenda: "Sesiones con agenda (%)", fDecisions: "Decisiones por sesión",
    fDelay: "Retraso medio al empezar (min)", fHourly: "Costo medio por persona-hora",
    fOccurrences: "Sesiones / mes", fRecurring: "Recurrente",
    fMinutes: "Tiene acta", fReviewed: "Revisada recientemente",
    diagnose: "Diagnosticar reunión", result: "Diagnóstico",
    error: "No se pudo diagnosticar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando reuniones de la demo…", score: "puntos", min: "min",
    band_healthy: "Saludable", band_watch: "Atención", band_stressed: "Estresada", band_critical: "Crítica",
    sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    g_too_long: "Demasiado larga", g_too_many_people: "Demasiada gente", g_no_agenda: "Sin agenda",
    g_no_decision: "Sin decisión", g_recurring_unreviewed: "Recurrente, nunca revisada",
    g_late_start: "Empieza tarde", g_no_minutes: "Sin acta",
    rec_shorten: "Acórtala: estándar de 25/45 minutos y termina a tiempo.",
    rec_trim_invitees: "Recorta invitados hasta quienes deciden; envía el acta al resto.",
    rec_require_agenda: "Exige agenda escrita antes de aceptar la invitación.",
    rec_end_with_decisions: "Termina con decisiones nombradas, responsables y plazos — o cancela.",
    rec_review_recurring: "Revisa las series recurrentes cada trimestre; elimina las sin propósito.",
    rec_start_on_time: "Empieza a tiempo aunque falten rezagados; el minuto de retraso quema personas-minuto.",
    rec_write_minutes: "Escribe un acta breve: decisiones, responsables, plazos.",
    rec_try_async: "Prueba asíncrono: un informe escrito reemplaza una reunión grande y sin decisión.",
    rec_keep_lean: "Mantenla ligera — este formato funciona.",
    limits: "Límites honestos: este consultor solo razona sobre cifras que escribes. No lee calendarios, no conoce salarios reales y el ahorro es aritmética, no una promesa. Las reuniones de la demo son ficticias.",
    footer: "ARA 1281 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1281 · Meeting Consultant</title>
<style>
:root{--bg:#170710;--panel:rgba(58,18,40,.62);--panel2:rgba(84,24,56,.55);--line:#5b2142;--pink:#f472b6;--pink2:#ec4899;--rose:#fb7185;--text:#fdf2f8;--muted:#d8a7c0;--yellow:#facc15;--red:#f87171}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#4a1030 0,transparent 60%),radial-gradient(700px 440px at -10% 35%,#33102a 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.clock{flex:0 0 72px;height:72px;border-radius:50%;border:3px solid var(--pink);position:relative;background:radial-gradient(circle at 35% 30%,rgba(244,114,182,.5),rgba(58,18,40,.4) 70%);box-shadow:0 0 28px rgba(236,72,153,.55)}
.clock:before{content:"";position:absolute;left:50%;top:50%;width:3px;height:24px;background:var(--pink);border-radius:3px;transform-origin:50% 0;transform:rotate(215deg)}
.clock:after{content:"";position:absolute;left:50%;top:50%;width:3px;height:17px;background:var(--rose);border-radius:3px;transform-origin:50% 0;transform:rotate(70deg)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--pink)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--pink);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:linear-gradient(90deg,var(--pink2),var(--pink));color:#2b0a1c}
.hero{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin:24px 0}
.gauge-card,.panel{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:24px;padding:20px;backdrop-filter:blur(10px)}
.gauge-wrap{display:flex;flex-wrap:wrap;gap:18px;align-items:center}
.gauge{position:relative;flex:0 0 168px;width:168px;height:168px}
.gauge svg{transform:rotate(-90deg)}
.gauge .num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.gauge .num b{font-size:52px;line-height:1;color:var(--pink)}
.gauge .num span{color:var(--muted);font-size:12px}
.hero h2{margin:0 0 6px;font-size:21px}.muted{color:var(--muted);line-height:1.5}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:12px;flex:1;min-width:min(100%,280px)}
.stat{background:rgba(23,7,16,.45);border:1px solid var(--line);border-radius:18px;padding:14px}
.stat .v{font-size:30px;font-weight:850;color:var(--pink);line-height:1.05;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:12.5px;margin-top:5px}
h2.sec{font-size:20px;margin:28px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,262px),1fr));gap:14px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px;position:relative;overflow:hidden}
.card:before{content:"";position:absolute;inset:auto -34px -50px auto;width:115px;height:115px;border-radius:50%;background:radial-gradient(circle,rgba(236,72,153,.35),transparent 70%)}
.card .name{font-size:17px;font-weight:750;overflow-wrap:anywhere}
.card .tag{color:var(--pink);font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.big{font-size:44px;font-weight:850;line-height:1;margin-top:8px}.big small{font-size:14px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-healthy{color:var(--pink)}.b-watch{color:var(--rose)}.b-stressed{color:var(--yellow)}.b-critical{color:var(--red)}
.meter{height:8px;border-radius:99px;background:#2b0a1c;margin:10px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--pink2),var(--pink),var(--rose))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px;position:relative}
.rows b{color:var(--text);float:right}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;position:relative}
.chip{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;border:1px solid var(--line);color:var(--rose);background:rgba(23,7,16,.5)}
.chip.high{color:#fff;background:rgba(220,38,38,.55)}
.chip.ok{color:var(--pink)}
.blist{display:flex;flex-direction:column;gap:9px}
.bitem{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.bitem.high{border-left-color:var(--red)}.bitem.low{border-left-color:var(--pink)}
.bitem .sev{font-weight:800;color:var(--rose)}.bitem .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#200a17;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.check{flex-direction:row;align-items:center;gap:9px;padding-top:22px}.check input{width:auto}
.btn{background:linear-gradient(90deg,var(--pink2),var(--pink));color:#2b0a1c;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--pink);border:1px solid var(--pink2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.6}
footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ol.rec{margin:8px 0;padding-left:22px;line-height:1.7}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="clock" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1281</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="pill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="hero">
  <div class="gauge-card">
    <h2 data-i18n="heroTitle"></h2>
    <p class="muted" data-i18n="heroHint"></p>
    <div class="gauge-wrap">
      <div class="gauge">
        <svg width="168" height="168" viewBox="0 0 168 168">
          <circle cx="84" cy="84" r="72" fill="none" stroke="#3b1226" stroke-width="14"/>
          <circle id="arc" cx="84" cy="84" r="72" fill="none" stroke="#ec4899" stroke-width="14"
            stroke-linecap="round" stroke-dasharray="452.4" stroke-dashoffset="452.4"/>
        </svg>
        <div class="num"><b id="gauge-num">–</b><span data-i18n="avgHealth"></span></div>
      </div>
      <div class="stats" id="stats"></div>
    </div>
  </div>
  <div class="panel">
    <h2 data-i18n="bottlenecks"></h2>
    <div class="blist" id="blist"><p class="muted" data-i18n="loading"></p></div>
  </div>
</section>

<h2 class="sec" data-i18n="meetings"></h2>
<div class="grid" id="grid"></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 class="sec" data-i18n="recommendations"></h2>
<div class="panel"><ol class="rec" id="recs"></ol>
<p class="muted" id="extremes"></p></div>

<h2 class="sec" data-i18n="diagnoseTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="diagnoseHint"></p>
  <form id="form">
    <label><span data-i18n="fTitle"></span><input id="f-title" value="Weekly status"></label>
    <label><span data-i18n="fDuration"></span><input id="f-duration" type="number" step="any" value="90"></label>
    <label><span data-i18n="fParticipants"></span><input id="f-participants" type="number" step="1" value="14"></label>
    <label><span data-i18n="fAgenda"></span><input id="f-agenda" type="number" step="any" value="20"></label>
    <label><span data-i18n="fDecisions"></span><input id="f-decisions" type="number" step="1" value="0"></label>
    <label><span data-i18n="fDelay"></span><input id="f-delay" type="number" step="any" value="8"></label>
    <label><span data-i18n="fHourly"></span><input id="f-hourly" type="number" step="any" value="75"></label>
    <label><span data-i18n="fOccurrences"></span><input id="f-occ" type="number" step="any" value="4"></label>
    <label class="check"><input id="f-recurring" type="checkbox" checked><span data-i18n="fRecurring"></span></label>
    <label class="check"><input id="f-minutes" type="checkbox"><span data-i18n="fMinutes"></span></label>
    <label class="check"><input id="f-reviewed" type="checkbox"><span data-i18n="fReviewed"></span></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="diagnose"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1281-lang") || "en";
if (!I18N[lang]) lang = "en";
var data = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function money(v){ return v.toLocaleString(lang === "en" ? "en-US" : lang === "pt" ? "pt-BR" : "es-ES", {maximumFractionDigits:2}); }
function applyLang(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (data) render();
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1281-lang", lang);
    applyLang();
  });
});
function render(){
  var s = data.summary;
  document.getElementById("gauge-num").textContent = Math.round(s.averageHealth);
  var arc = document.getElementById("arc");
  arc.setAttribute("stroke-dashoffset", String(452.4 * (1 - s.averageHealth / 100)));
  document.getElementById("stats").innerHTML = [
    [money(s.costPerMonth), t("costMonth")],
    [money(s.savingsPerMonth) + " (" + s.savingsPct + "%)", t("savingsMonth")],
    [s.bottleneckCount, t("bottleneckTotal")],
    [s.personHoursPerMonth, t("personHours")]
  ].map(function(x){ return '<div class="stat"><div class="v">' + esc(x[0]) + '</div><div class="k">' + esc(x[1]) + "</div></div>"; }).join("");
  var items = [];
  data.meetings.forEach(function(m){
    m.bottlenecks.forEach(function(g){ items.push({m:m, g:g}); });
  });
  items.sort(function(a,b){ return b.g.impact - a.g.impact; });
  document.getElementById("blist").innerHTML = items.length ? items.slice(0,7).map(function(x){
    return '<div class="bitem ' + x.g.severity + '"><span class="sev">' + esc(t("sev_"+x.g.severity)) + "</span><b>" +
      esc(t("g_"+x.g.code)) + "</b><span>" + esc(x.m.title) + '</span><span class="det">' + esc(x.g.detail) + "</span></div>";
  }).join("") : '<p class="muted">' + esc(t("noBottlenecks")) + "</p>";
  document.getElementById("grid").innerHTML = data.meetings.map(function(m){
    var chips = m.bottlenecks.length ? m.bottlenecks.map(function(g){
      return '<span class="chip ' + g.severity + '">' + esc(t("g_"+g.code)) + "</span>";
    }).join("") : '<span class="chip ok">' + esc(t("noBottlenecks")) + "</span>";
    return '<article class="card"><div class="tag">' + esc(m.recurring ? t("recurring") : t("oneOff")) + '</div>' +
      '<div class="name">' + esc(m.title) + "</div>" +
      '<div class="big">' + m.healthScore + "<small> " + esc(t("score")) + '</small><span class="badge b-' + m.band + '">' + esc(t("band_"+m.band)) + "</span></div>" +
      '<div class="meter"><i style="width:' + m.healthScore + '%"></i></div>' +
      '<div class="rows">' +
      esc(t("duration")) + " <b>" + m.durationMin + " " + esc(t("min")) + "</b><br>" +
      esc(t("participants")) + " <b>" + m.participants + "</b><br>" +
      esc(t("agenda")) + " <b>" + m.agendaPct + "%</b><br>" +
      esc(t("decisions")) + " <b>" + m.decisions + "</b><br>" +
      esc(t("delay")) + " <b>" + m.avgDelayMin + " " + esc(t("min")) + "</b><br>" +
      esc(t("minutes")) + " <b>" + esc(m.hasMinutes ? t("yes") : t("no")) + "</b><br>" +
      esc(t("costSession")) + " <b>" + money(m.costPerSession) + "</b><br>" +
      esc(t("suggested")) + " <b>" + m.suggestedDurationMin + " " + esc(t("min")) + " × " + m.suggestedParticipants + "</b><br>" +
      esc(t("savingsSession")) + " <b>" + money(m.savingsPerSession) + " (" + m.savingsPct + "%)</b></div>" +
      '<div class="chips">' + chips + "</div></article>";
  }).join("");
  document.getElementById("recs").innerHTML = s.recommendations.map(function(r){
    return "<li>" + esc(t("rec_"+r)) + "</li>";
  }).join("");
  document.getElementById("extremes").textContent = t("worst") + ": " + s.worstMeeting + " · " + t("healthiest") + ": " + s.healthiestMeeting;
}
function load(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ data = d; render(); })
    .catch(function(){ document.getElementById("blist").textContent = t("error"); });
}
document.getElementById("reload").addEventListener("click", load);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var v = function(id){ return Number(document.getElementById(id).value); };
  var body = { meetings: [{
    title: document.getElementById("f-title").value,
    durationMin: v("f-duration"), participants: v("f-participants"),
    agendaPct: v("f-agenda"), decisions: v("f-decisions"), avgDelayMin: v("f-delay"),
    hourlyCost: v("f-hourly"), occurrencesPerMonth: v("f-occ"),
    recurring: document.getElementById("f-recurring").checked,
    hasMinutes: document.getElementById("f-minutes").checked,
    reviewedRecently: document.getElementById("f-reviewed").checked
  }]};
  fetch("/api/diagnose", { method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify(body) })
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function(d){
      var m = d.meetings[0];
      document.getElementById("result").textContent = t("result") + ": " + m.title + " — " +
        t("health") + " " + m.healthScore + "/100 (" + t("band_"+m.band) + ") · " +
        t("costSession") + " " + money(m.costPerSession) + " · " +
        t("savingsSession") + " " + money(m.savingsPerSession) + " (" + m.savingsPct + "%) · " +
        t("suggested") + " " + m.suggestedDurationMin + " " + t("min") + " × " + m.suggestedParticipants + "\\n" +
        t("bottlenecks") + ": " + (m.bottlenecks.map(function(g){ return t("g_"+g.code); }).join(", ") || t("noBottlenecks")) + "\\n" +
        m.recommendations.map(function(r){ return "• " + t("rec_"+r); }).join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
applyLang();
load();
</script>
</body>
</html>
`;
}
