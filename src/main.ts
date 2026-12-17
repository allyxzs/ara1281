// main.ts — CLI of ARA 1281 Meeting Consultant (Consultor de Reuniões).
//
//   bin/ara1281 demo [--json] [--lang en|pt|es]
//   bin/ara1281 diagnose exemplo/reunioes.json [--json] [--lang en|pt|es]
//   bin/ara1281 grafico [file.svg]
//   bin/ara1281 serve [--porta 12810]
//   bin/ara1281 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { diagnosticar, ErroReuniao } from "./reunioes.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { IdiomaCli } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1281 · Meeting Consultant ${VERSAO}
A meeting clinic — local and private.

Diagnoses bottlenecks in meetings you describe: duration, participants,
agenda coverage, decisions, late starts, minutes and average hourly
cost become a health score (0-100), a bottleneck list (too long, too
many people, no agenda, no decision, recurring unreviewed, late start,
no minutes), estimated cost, potential savings from a leaner format and
prioritized recommendations. It reads no calendar and knows no salaries:
it reasons only over the numbers you give it.

Usage:
  ./bin/ara1281 demo                            offline demo (fictional meetings)
  ./bin/ara1281 demo --json                     the same demo as JSON
  ./bin/ara1281 demo --lang pt                  demo report in Portuguese (en|pt|es)
  ./bin/ara1281 diagnose exemplo/reunioes.json  diagnose meetings from a JSON file
  ./bin/ara1281 diagnose file.json --json       full diagnosis as JSON
  ./bin/ara1281 grafico                         print assets/grafico.svg
  ./bin/ara1281 grafico out.svg                 write the chart to out.svg
  ./bin/ara1281 serve                           clinic at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1281 --version                       version
  ./bin/ara1281 help                            this help

Input JSON: an array of meetings, or {"meetings":[...]}. Each meeting:
  title, durationMin, participants, agendaPct (0-100), decisions, and
  optionally recurring, avgDelayMin, hasMinutes, hourlyCost (per
  person-hour), occurrencesPerMonth, reviewedRecently.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): IdiomaCli {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es") throw new ErroReuniao("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1281 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, undefined, idioma(rest)).trimEnd());
    } else if (cmd === "diagnose" || cmd === "diagnosticar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroReuniao("usage: ara1281 diagnose <meetings.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroReuniao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const d = diagnosticar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(d, null, 2)
        : relatorioDemo(d, `diagnosis of ${file}`, idioma(rest)).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroReuniao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
