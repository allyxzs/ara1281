# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1281 Meeting Consultant (Consultor de Reuniões /
  Consultor de Reuniones), family 12xx Trabalho, Negócios & Produção.
- Health score (0–100) per meeting, bottleneck diagnosis (too long, too
  many people, no agenda, no decision, recurring unreviewed, late start,
  no minutes), estimated cost, potential savings from a leaner format
  (shorter, fewer invitees) and prioritized recommendations.
- CLI: `demo`, `diagnose <meetings.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` for reports.
- Local API on 127.0.0.1:12810 (`/api/health`, `/api/demo`,
  `POST /api/diagnose`) and a trilingual pink glass dashboard (EN
  default, PT, ES) with a saved language preference and a health gauge.
- Deterministic demo (8 fictional meetings, 2026-12-17) and chart.
