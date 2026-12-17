# ARA 1281 · Meeting Consultant

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1281 demo](assets/demo.gif)

<p align="center"><img src="assets/logo.svg" width="120" alt="ARA 1281 logo"></p>

> **Your 90-minute status marathon, priced.** A local meeting clinic that
> finds the bottlenecks — too long, too many people, no agenda, no
> decision — and shows what a leaner format would save.

Part of the ARA family (12xx Trabalho, Negócios & Produção). Local and
private: it runs only on `127.0.0.1:12810`, with zero dependencies, no
account, no telemetry and no external network. It reads no calendar and
knows no one's salary — it reasons only over numbers you type.

## What it does

For each meeting you describe (title, duration in minutes, participants,
recurring?, % of sessions with an agenda, decisions taken, average late
start, has minutes?, average cost per person-hour), it computes:

- **Health score 0–100** with a band (healthy / watch / stressed / critical);
- **Bottlenecks detected**: too long (>60 min), too many people (>8),
  no agenda (<50% of sessions), no decision, recurring series never
  reviewed, late starts (>5 min), no minutes — each with severity and
  the health points it costs;
- **Estimated cost** per session and per month (duration × participants
  × hourly cost × sessions/month) and person-hours;
- **Potential savings** from a leaner format (cap at 45/30 minutes and
  8 participants), per session and per month, in money and %;
- **Prioritized recommendations** (shorten, trim invitees, require an
  agenda, end with decisions, review recurring series, start on time,
  write minutes, try async) ordered by bottleneck impact.

The web page is a dark premium dashboard with pink neon: a health-gauge
hero, the top bottleneck list, one card per meeting, and a form to
diagnose your own meeting. Interface complete in **English (default),
Portuguese and Spanish**, with a visible selector and the preference
saved in `localStorage`.

## Demo (real output, fictional meetings)

```text
$ ./bin/ara1281 demo
ARA 1281 Meeting Consultant — demo (fictional meetings) (2026-12-17)
Meetings: 8 · Average health: 49.38/100 · 361 person-hours/month
Cost/month: 24991.25 · Potential savings/month: 16270 (65.1%)

Meetings (health / bottlenecks / cost per session):
  Daily standup              health  90  healthy  15min x6  cost 90  [—]
  Weekly status marathon     health   0  critical 90min x14  cost 1575  [too_long, too_many_people, no_decision, no_agenda, late_start, no_minutes, recurring_unreviewed]
  Product planning           health  76  watch    60min x7  cost 630  [—]
  All-hands broadcast        health  16  critical 60min x48  cost 2640  [too_many_people, no_decision, late_start, recurring_unreviewed]
  Design critique            health  95  healthy  45min x5  cost 300  [—]
  Legacy committee           health   0  critical 120min x11  cost 1540  [too_long, no_agenda, no_decision, late_start, too_many_people, no_minutes, recurring_unreviewed]
  Sales pipeline review      health  46  stressed 50min x9  cost 637.5  [too_many_people, no_minutes]
  Quick unblock pair         health  72  watch    25min x3  cost 81.25  [no_minutes]

Bottlenecks: 21 too_long=2 too_many_people=4 no_agenda=2 no_decision=3 recurring_unreviewed=3 late_start=3 no_minutes=4
Worst: Weekly status marathon · Healthiest: Design critique
Recommendations (priority order): trim_invitees, write_minutes, end_with_decisions, review_recurring, start_on_time, shorten, require_agenda
```

![Dashboard print](assets/print.png)

![Health chart](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping). No install step,
zero dependencies.

```sh
./bin/ara1281 demo                                  # offline demo
./bin/ara1281 demo --lang pt                        # report in PT (en|pt|es)
./bin/ara1281 diagnose exemplo/reunioes.json         # diagnose your meetings
./bin/ara1281 diagnose exemplo/reunioes.json --json  # full diagnosis as JSON
./bin/ara1281 grafico                               # print the SVG chart
./bin/ara1281 serve                                 # http://127.0.0.1:12810/
./bin/ara1281 --version
make check                                          # tests + chart diff + demo + example
```

Input JSON: an array of meetings, or `{"meetings":[...]}`. Each meeting:
`title`, `durationMin`, `participants`, `agendaPct` (0–100), `decisions`,
and optionally `recurring`, `avgDelayMin`, `hasMinutes`, `hourlyCost`
(per person-hour), `occurrencesPerMonth`, `reviewedRecently`. See
[`exemplo/reunioes.json`](exemplo/reunioes.json).

## API (local only)

| Route | Description |
|---|---|
| `GET /` | Trilingual dashboard (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1281","porta":12810}` |
| `GET /api/demo` | Diagnosis of the 8 fictional demo meetings |
| `POST /api/diagnose` | Diagnose `{"meetings":[...]}` from the request body |

## Tests

```sh
node --test tests/*.test.ts   # or: make test
```

16 tests: scoring and every bottleneck, cost/savings arithmetic,
deterministic demo and chart, invalid-input rejection, the HTTP API
contract, and trilingual coverage (same i18n key set in EN/PT/ES,
selector + `localStorage` + English default in the served HTML, and the
three READMEs linking to each other).

## Privacy

Everything runs on your machine. The server binds only to `127.0.0.1`,
there are no external requests, no CDN, no telemetry and no account.
Your meeting numbers never leave the process.

## Honest limits

- The consultant only reasons over numbers you type: it reads no
  calendar, observes no meeting and knows no real salaries. If the
  inputs are guesses, the diagnosis is a guess with arithmetic on top.
- Thresholds (60 minutes, 8 people, 50% agenda…) are rules of thumb,
  not laws; a 90-minute workshop with decisions can be healthy work.
- "Potential savings" assumes the leaner format keeps the same value —
  it prices time, not outcomes. Cutting people who must decide is not
  a saving.
- Demo meetings are fictional, with a fixed reference date (2026-12-17).

## License

MIT — Copyright (c) 2026 allyxzs. See [LICENSE](LICENSE).
