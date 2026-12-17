// reunioes.ts — core of ARA 1281 Meeting Consultant (Consultor de Reuniões).
// Diagnoses meeting bottlenecks from numbers the user supplies: duration,
// participants, agenda coverage, decisions, late starts, minutes and cost.
// It observes no calendar and reads no one's agenda — local reasoning only.

export class ErroReuniao extends Error {}

export interface ReuniaoEntrada {
  title: string;
  durationMin: number;
  participants: number;
  recurring?: boolean;
  agendaPct: number; // % of sessions (or of the time) with a written agenda, 0-100
  decisions: number;
  avgDelayMin?: number;
  hasMinutes?: boolean;
  hourlyCost?: number; // average cost per person-hour, in your currency
  occurrencesPerMonth?: number;
  reviewedRecently?: boolean; // recurring meeting reviewed in the last ~90 days
}

export type GargaloCodigo =
  | "too_long" | "too_many_people" | "no_agenda" | "no_decision"
  | "recurring_unreviewed" | "late_start" | "no_minutes";

export interface Gargalo {
  code: GargaloCodigo;
  severity: "high" | "medium" | "low";
  impact: number; // health points this bottleneck costs
  detail: string;
}

export interface ReuniaoDiagnosticada {
  title: string;
  durationMin: number;
  participants: number;
  recurring: boolean;
  agendaPct: number;
  decisions: number;
  avgDelayMin: number;
  hasMinutes: boolean;
  hourlyCost: number;
  occurrencesPerMonth: number;
  healthScore: number; // 0-100
  band: "healthy" | "watch" | "stressed" | "critical";
  bottlenecks: Gargalo[];
  personHoursPerSession: number;
  costPerSession: number;
  costPerMonth: number;
  suggestedDurationMin: number;
  suggestedParticipants: number;
  savingsPerSession: number;
  savingsPerMonth: number;
  savingsPct: number;
  recommendations: string[]; // prioritized codes
}

export interface Diagnostico {
  meetings: ReuniaoDiagnosticada[];
  summary: {
    referenceDate: string;
    meetingCount: number;
    averageHealth: number;
    personHoursPerMonth: number;
    costPerMonth: number;
    savingsPerMonth: number;
    savingsPct: number;
    bottleneckCount: number;
    bottleneckCounts: Record<GargaloCodigo, number>;
    bands: Record<string, number>;
    worstMeeting: string;
    healthiestMeeting: string;
    recommendations: string[];
  };
}

const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function num(v: unknown, field: string, title: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroReuniao(`meeting "${title}": ${field} must be a finite number`);
  return v;
}

function validar(raw: unknown, i: number): Required<ReuniaoEntrada> {
  if (!raw || typeof raw !== "object") throw new ErroReuniao(`meeting ${i + 1} must be an object`);
  const r = raw as Record<string, unknown>;
  const title = typeof r.title === "string" && r.title.trim() ? r.title.trim() : `Meeting ${i + 1}`;
  const durationMin = num(r.durationMin, "durationMin", title);
  const participants = num(r.participants, "participants", title);
  const agendaPct = num(r.agendaPct, "agendaPct", title);
  const decisions = num(r.decisions, "decisions", title);
  const avgDelayMin = r.avgDelayMin === undefined ? 0 : num(r.avgDelayMin, "avgDelayMin", title);
  const hourlyCost = r.hourlyCost === undefined ? 0 : num(r.hourlyCost, "hourlyCost", title);
  const recurring = r.recurring === true;
  const occurrencesPerMonth = r.occurrencesPerMonth === undefined
    ? (recurring ? 4 : 1) : num(r.occurrencesPerMonth, "occurrencesPerMonth", title);
  if (durationMin <= 0 || durationMin > 1440) throw new ErroReuniao(`meeting "${title}": durationMin must be 1..1440`);
  if (!Number.isInteger(participants) || participants < 1 || participants > 10000)
    throw new ErroReuniao(`meeting "${title}": participants must be an integer 1..10000`);
  if (agendaPct < 0 || agendaPct > 100) throw new ErroReuniao(`meeting "${title}": agendaPct must be 0..100`);
  if (!Number.isInteger(decisions) || decisions < 0) throw new ErroReuniao(`meeting "${title}": decisions must be an integer >= 0`);
  if (avgDelayMin < 0 || avgDelayMin > durationMin) throw new ErroReuniao(`meeting "${title}": avgDelayMin must be 0..durationMin`);
  if (hourlyCost < 0) throw new ErroReuniao(`meeting "${title}": hourlyCost must be >= 0`);
  if (occurrencesPerMonth <= 0 || occurrencesPerMonth > 100) throw new ErroReuniao(`meeting "${title}": occurrencesPerMonth must be 1..100`);
  return {
    title, durationMin, participants, recurring, agendaPct, decisions, avgDelayMin,
    hasMinutes: r.hasMinutes === true, hourlyCost, occurrencesPerMonth,
    reviewedRecently: r.reviewedRecently === true,
  };
}

export function diagnosticarReuniao(raw: unknown, i = 0): ReuniaoDiagnosticada {
  const m = validar(raw, i);
  const gargalos: Gargalo[] = [];
  let score = 100;
  const penalizar = (pts: number) => { score -= pts; return pts; };

  // Duration
  const durPts = m.durationMin <= 30 ? 0 : m.durationMin <= 45 ? 5 : m.durationMin <= 60 ? 12 : m.durationMin <= 90 ? 22 : 32;
  penalizar(durPts);
  if (m.durationMin > 60) gargalos.push({
    code: "too_long", severity: m.durationMin > 90 ? "high" : "medium", impact: durPts,
    detail: `${m.durationMin} min sessions; attention and decisions decay after ~45 min`,
  });
  // Participants
  const pplPts = m.participants <= 5 ? 0 : m.participants <= 8 ? 6 : m.participants <= 12 ? 14 : 22;
  penalizar(pplPts);
  if (m.participants > 8) gargalos.push({
    code: "too_many_people", severity: m.participants > 12 ? "high" : "medium", impact: pplPts,
    detail: `${m.participants} participants; beyond ~8, most people only listen`,
  });
  // Agenda
  const agendaPts = m.agendaPct >= 80 ? 0 : m.agendaPct >= 50 ? 8 : m.agendaPct >= 20 ? 16 : 24;
  penalizar(agendaPts);
  if (m.agendaPct < 50) gargalos.push({
    code: "no_agenda", severity: m.agendaPct < 20 ? "high" : "medium", impact: agendaPts,
    detail: `agenda present in only ${m.agendaPct}% of sessions`,
  });
  // Decisions
  const decPts = m.decisions >= 3 ? 0 : m.decisions === 2 ? 4 : m.decisions === 1 ? 10 : 20;
  penalizar(decPts);
  if (m.decisions === 0) gargalos.push({
    code: "no_decision", severity: m.durationMin >= 45 ? "high" : "medium", impact: decPts,
    detail: "ends without a single recorded decision",
  });
  // Late starts
  const delayPts = m.avgDelayMin <= 2 ? 0 : m.avgDelayMin <= 5 ? 6 : m.avgDelayMin <= 10 ? 12 : 18;
  penalizar(delayPts);
  if (m.avgDelayMin > 5) gargalos.push({
    code: "late_start", severity: m.avgDelayMin > 10 ? "high" : "medium", impact: delayPts,
    detail: `starts ${m.avgDelayMin} min late on average (${round2(m.avgDelayMin * m.participants)} person-min lost per session)`,
  });
  // Minutes
  if (!m.hasMinutes) {
    const pts = penalizar(10);
    gargalos.push({ code: "no_minutes", severity: m.decisions > 0 ? "medium" : "low", impact: pts,
      detail: "no minutes/notes, so decisions (if any) live in memory" });
  }
  // Recurring without review
  if (m.recurring && !m.reviewedRecently) {
    const pts = penalizar(10);
    gargalos.push({ code: "recurring_unreviewed", severity: "medium", impact: pts,
      detail: "recurring series not reviewed recently — it may have outlived its purpose" });
  }

  const healthScore = Math.round(clamp(score, 0, 100));
  const band = healthScore >= 80 ? "healthy" : healthScore >= 60 ? "watch" : healthScore >= 40 ? "stressed" : "critical";
  gargalos.sort((a, b) => b.impact - a.impact);

  const personHours = (m.durationMin / 60) * m.participants;
  const costPerSession = personHours * m.hourlyCost;
  const suggestedDurationMin = m.durationMin > 60 ? 45 : m.durationMin > 45 ? 30 : m.durationMin;
  const suggestedParticipants = Math.min(m.participants, 8);
  const suggestedCost = (suggestedDurationMin / 60) * suggestedParticipants * m.hourlyCost;
  const savingsPerSession = Math.max(0, costPerSession - suggestedCost);

  const recPorGargalo: Record<GargaloCodigo, string> = {
    too_long: "shorten", too_many_people: "trim_invitees", no_agenda: "require_agenda",
    no_decision: "end_with_decisions", recurring_unreviewed: "review_recurring",
    late_start: "start_on_time", no_minutes: "write_minutes",
  };
  const recommendations: string[] = [];
  for (const g of gargalos) {
    const rec = recPorGargalo[g.code];
    if (!recommendations.includes(rec)) recommendations.push(rec);
  }
  if (m.decisions === 0 && m.participants > 8 && !recommendations.includes("try_async"))
    recommendations.unshift("try_async");
  if (recommendations.length === 0) recommendations.push("keep_lean");

  return {
    ...m, healthScore, band, bottlenecks: gargalos,
    personHoursPerSession: round2(personHours),
    costPerSession: round2(costPerSession),
    costPerMonth: round2(costPerSession * m.occurrencesPerMonth),
    suggestedDurationMin, suggestedParticipants,
    savingsPerSession: round2(savingsPerSession),
    savingsPerMonth: round2(savingsPerSession * m.occurrencesPerMonth),
    savingsPct: costPerSession > 0 ? round2((savingsPerSession / costPerSession) * 100) : 0,
    recommendations,
  };
}

export function diagnosticar(entrada: unknown, referenceDate = "2026-12-17"): Diagnostico {
  const lista = Array.isArray(entrada) ? entrada
    : (entrada as { meetings?: unknown })?.meetings;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroReuniao('input must be an array of meetings or {"meetings":[...]} with at least one meeting');
  if (lista.length > 500) throw new ErroReuniao("at most 500 meetings per diagnosis");
  const meetings = lista.map((m, i) => diagnosticarReuniao(m, i));

  const counts = { too_long: 0, too_many_people: 0, no_agenda: 0, no_decision: 0,
    recurring_unreviewed: 0, late_start: 0, no_minutes: 0 } as Record<GargaloCodigo, number>;
  const bands: Record<string, number> = { healthy: 0, watch: 0, stressed: 0, critical: 0 };
  for (const m of meetings) {
    bands[m.band]++;
    for (const g of m.bottlenecks) counts[g.code]++;
  }
  const costPerMonth = meetings.reduce((s, m) => s + m.costPerMonth, 0);
  const savingsPerMonth = meetings.reduce((s, m) => s + m.savingsPerMonth, 0);
  const sorted = [...meetings].sort((a, b) => a.healthScore - b.healthScore);
  // Aggregate recommendations: most frequent bottleneck first.
  const recOrder = (Object.entries(counts) as [GargaloCodigo, number][])
    .filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1])
    .map(([code]) => ({ too_long: "shorten", too_many_people: "trim_invitees", no_agenda: "require_agenda",
      no_decision: "end_with_decisions", recurring_unreviewed: "review_recurring",
      late_start: "start_on_time", no_minutes: "write_minutes" }[code]));
  return {
    meetings,
    summary: {
      referenceDate,
      meetingCount: meetings.length,
      averageHealth: round2(meetings.reduce((s, m) => s + m.healthScore, 0) / meetings.length),
      personHoursPerMonth: round2(meetings.reduce((s, m) => s + m.personHoursPerSession * m.occurrencesPerMonth, 0)),
      costPerMonth: round2(costPerMonth),
      savingsPerMonth: round2(savingsPerMonth),
      savingsPct: costPerMonth > 0 ? round2((savingsPerMonth / costPerMonth) * 100) : 0,
      bottleneckCount: meetings.reduce((s, m) => s + m.bottlenecks.length, 0),
      bottleneckCounts: counts, bands,
      worstMeeting: sorted[0].title,
      healthiestMeeting: sorted[sorted.length - 1].title,
      recommendations: recOrder.length ? recOrder : ["keep_lean"],
    },
  };
}
