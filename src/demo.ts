// demo.ts — deterministic offline demo: 8 fictional meetings, fixed date.
import { diagnosticar } from "./reunioes.ts";
import type { Diagnostico, ReuniaoEntrada } from "./reunioes.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type IdiomaCli = "en" | "pt" | "es";

export const REUNIOES_DEMO: ReuniaoEntrada[] = [
  { title: "Daily standup", durationMin: 15, participants: 6, recurring: true, agendaPct: 90, decisions: 2, avgDelayMin: 1, hasMinutes: true, hourlyCost: 60, occurrencesPerMonth: 20, reviewedRecently: true },
  { title: "Weekly status marathon", durationMin: 90, participants: 14, recurring: true, agendaPct: 20, decisions: 0, avgDelayMin: 8, hasMinutes: false, hourlyCost: 75, occurrencesPerMonth: 4 },
  { title: "Product planning", durationMin: 60, participants: 7, recurring: true, agendaPct: 85, decisions: 4, avgDelayMin: 3, hasMinutes: true, hourlyCost: 90, occurrencesPerMonth: 4, reviewedRecently: true },
  { title: "All-hands broadcast", durationMin: 60, participants: 48, recurring: true, agendaPct: 70, decisions: 0, avgDelayMin: 6, hasMinutes: true, hourlyCost: 55, occurrencesPerMonth: 2 },
  { title: "Design critique", durationMin: 45, participants: 5, recurring: false, agendaPct: 100, decisions: 3, avgDelayMin: 0, hasMinutes: true, hourlyCost: 80 },
  { title: "Legacy committee", durationMin: 120, participants: 11, recurring: true, agendaPct: 0, decisions: 0, avgDelayMin: 12, hasMinutes: false, hourlyCost: 70, occurrencesPerMonth: 4 },
  { title: "Sales pipeline review", durationMin: 50, participants: 9, recurring: true, agendaPct: 60, decisions: 2, avgDelayMin: 5, hasMinutes: false, hourlyCost: 85, occurrencesPerMonth: 4, reviewedRecently: true },
  { title: "Quick unblock pair", durationMin: 25, participants: 3, recurring: false, agendaPct: 50, decisions: 1, avgDelayMin: 2, hasMinutes: false, hourlyCost: 65 },
];

export function executarDemo(): Diagnostico {
  return diagnosticar(REUNIOES_DEMO, DATA_REFERENCIA);
}

const TEXTOS: Record<IdiomaCli, Record<string, string>> = {
  en: { demo: "demo (fictional meetings)", meetings: "Meetings", avgHealth: "Average health",
    costMonth: "Cost/month", savings: "Potential savings/month", personHours: "person-hours/month",
    list: "Meetings (health / bottlenecks / cost per session):", bottlenecks: "Bottlenecks",
    worst: "Worst", healthiest: "Healthiest", recommendations: "Recommendations (priority order)",
    note: "Note: fictional demo numbers — the consultant reasons only over what you type; it reads no calendar." },
  pt: { demo: "demo (reuniões fictícias)", meetings: "Reuniões", avgHealth: "Saúde média",
    costMonth: "Custo/mês", savings: "Economia potencial/mês", personHours: "pessoas-hora/mês",
    list: "Reuniões (saúde / gargalos / custo por sessão):", bottlenecks: "Gargalos",
    worst: "Pior", healthiest: "Mais saudável", recommendations: "Recomendações (ordem de prioridade)",
    note: "Nota: números fictícios da demo — o consultor só raciocina sobre o que você digita; não lê calendário nenhum." },
  es: { demo: "demo (reuniones ficticias)", meetings: "Reuniones", avgHealth: "Salud media",
    costMonth: "Costo/mes", savings: "Ahorro potencial/mes", personHours: "personas-hora/mes",
    list: "Reuniones (salud / cuellos de botella / costo por sesión):", bottlenecks: "Cuellos de botella",
    worst: "Peor", healthiest: "Más saludable", recommendations: "Recomendaciones (orden de prioridad)",
    note: "Nota: cifras ficticias de la demo — el consultor solo razona sobre lo que escribes; no lee ningún calendario." },
};

export function relatorioDemo(d: Diagnostico = executarDemo(), titulo?: string, lang: IdiomaCli = "en"): string {
  const t = TEXTOS[lang] ?? TEXTOS.en;
  const s = d.summary;
  const lines = [
    `ARA 1281 Meeting Consultant — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.meetings}: ${s.meetingCount} · ${t.avgHealth}: ${s.averageHealth}/100 · ${s.personHoursPerMonth} ${t.personHours}`,
    `${t.costMonth}: ${s.costPerMonth} · ${t.savings}: ${s.savingsPerMonth} (${s.savingsPct}%)`,
    "",
    t.list,
    ...d.meetings.map((m) =>
      `  ${m.title.padEnd(26)} health ${String(m.healthScore).padStart(3)}  ${m.band.padEnd(8)} ` +
      `${m.durationMin}min x${m.participants}  cost ${m.costPerSession}  [${m.bottlenecks.map((g) => g.code).join(", ") || "—"}]`),
    "",
    `${t.bottlenecks}: ${s.bottleneckCount} ` +
      Object.entries(s.bottleneckCounts).filter(([, n]) => n > 0).map(([k, n]) => `${k}=${n}`).join(" "),
    `${t.worst}: ${s.worstMeeting} · ${t.healthiest}: ${s.healthiestMeeting}`,
    `${t.recommendations}: ${s.recommendations.join(", ")}`,
    t.note,
  ];
  return lines.join("\n") + "\n";
}
