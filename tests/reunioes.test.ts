import { test } from "node:test";
import assert from "node:assert/strict";
import { diagnosticar, diagnosticarReuniao, ErroReuniao } from "../src/reunioes.ts";
import { executarDemo, relatorioDemo, REUNIOES_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const lean = { title: "Lean", durationMin: 25, participants: 4, agendaPct: 100, decisions: 3,
  avgDelayMin: 0, hasMinutes: true, hourlyCost: 60 };
const marathon = { title: "Marathon", durationMin: 120, participants: 14, recurring: true,
  agendaPct: 0, decisions: 0, avgDelayMin: 12, hasMinutes: false, hourlyCost: 70, occurrencesPerMonth: 4 };

test("lean meeting scores 100 with no bottlenecks", () => {
  const m = diagnosticarReuniao(lean);
  assert.equal(m.healthScore, 100);
  assert.equal(m.band, "healthy");
  assert.deepEqual(m.bottlenecks, []);
  assert.deepEqual(m.recommendations, ["keep_lean"]);
  assert.equal(m.savingsPerSession, 0);
});

test("long decision-free marathon hits every bottleneck and scores low", () => {
  const m = diagnosticarReuniao(marathon);
  const codes = m.bottlenecks.map((g) => g.code).sort();
  assert.deepEqual(codes, ["late_start", "no_agenda", "no_decision", "no_minutes",
    "recurring_unreviewed", "too_long", "too_many_people"]);
  assert.ok(m.healthScore <= 10, `score ${m.healthScore}`);
  assert.equal(m.band, "critical");
  assert.equal(m.recommendations[0], "try_async");
});

test("cost and savings arithmetic: cut duration and participants", () => {
  const m = diagnosticarReuniao(marathon);
  assert.equal(m.costPerSession, 2 * 14 * 70); // 1960
  assert.equal(m.suggestedDurationMin, 45);
  assert.equal(m.suggestedParticipants, 8);
  assert.equal(m.savingsPerSession, 1960 - 0.75 * 8 * 70); // 1540
  assert.equal(m.savingsPerMonth, 1540 * 4);
  assert.ok(m.savingsPct > 78 && m.savingsPct < 79);
});

test("reviewed recurring meeting is not flagged as unreviewed", () => {
  const m = diagnosticarReuniao({ ...lean, recurring: true, reviewedRecently: true });
  assert.ok(!m.bottlenecks.some((g) => g.code === "recurring_unreviewed"));
  const stale = diagnosticarReuniao({ ...lean, recurring: true });
  assert.ok(stale.bottlenecks.some((g) => g.code === "recurring_unreviewed"));
});

test("summary aggregates cost, savings, bands and worst meeting", () => {
  const d = diagnosticar([lean, marathon]);
  assert.equal(d.summary.meetingCount, 2);
  assert.equal(d.summary.worstMeeting, "Marathon");
  assert.equal(d.summary.healthiestMeeting, "Lean");
  assert.equal(d.summary.bands.healthy, 1);
  assert.equal(d.summary.bands.critical, 1);
  assert.ok(d.summary.savingsPerMonth > 0);
  assert.ok(d.summary.recommendations.length >= 3);
});

test("demo is deterministic, fictional and dated", () => {
  const a = executarDemo(), b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.summary.meetingCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(REUNIOES_DEMO.length, 8);
  assert.ok(a.summary.bottleneckCount > 10);
  assert.ok(relatorioDemo(a).includes("Weekly status marathon"));
  assert.ok(relatorioDemo(a, undefined, "pt").includes("Saúde média"));
  assert.ok(relatorioDemo(a, undefined, "es").includes("Salud media"));
});

test("chart is deterministic SVG with the demo scores", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("ARA 1281"));
  assert.ok(svg.includes("Legacy committee") || svg.includes("Legacy"));
});

test("invalid inputs are rejected with clear errors", () => {
  assert.throws(() => diagnosticar([]), ErroReuniao);
  assert.throws(() => diagnosticar({}), ErroReuniao);
  assert.throws(() => diagnosticarReuniao({ ...lean, durationMin: 0 }), /durationMin/);
  assert.throws(() => diagnosticarReuniao({ ...lean, participants: 2.5 }), /participants/);
  assert.throws(() => diagnosticarReuniao({ ...lean, agendaPct: 140 }), /agendaPct/);
  assert.throws(() => diagnosticarReuniao({ ...lean, decisions: -1 }), /decisions/);
  assert.throws(() => diagnosticarReuniao({ ...lean, avgDelayMin: 99 }), /avgDelayMin/);
});
