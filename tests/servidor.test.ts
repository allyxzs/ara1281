import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1281", porta: 12810 });
});

test("GET /api/demo returns the fictional diagnosis", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.meetingCount, 8);
  assert.ok(d.summary.bottleneckCount > 0);
});

test("POST /api/diagnose diagnoses user meetings", async () => {
  const r = await fetch(`${baseUrl}/api/diagnose`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ meetings: [{ title: "Status", durationMin: 90, participants: 14,
      recurring: true, agendaPct: 20, decisions: 0, avgDelayMin: 8, hasMinutes: false, hourlyCost: 75 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.meetings[0].title, "Status");
  assert.ok(d.meetings[0].bottlenecks.some((g: { code: string }) => g.code === "no_decision"));
  assert.ok(d.meetings[0].savingsPerSession > 0);
});

test("POST /api/diagnose rejects invalid JSON and invalid meetings", async () => {
  const bad = await fetch(`${baseUrl}/api/diagnose`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/diagnose`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ meetings: [{ title: "X", durationMin: -5, participants: 3, agendaPct: 50, decisions: 1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1281"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
