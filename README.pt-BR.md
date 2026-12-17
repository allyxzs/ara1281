# ARA 1281 · Consultor de Reuniões

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo do ARA 1281](assets/demo.gif)

<p align="center"><img src="assets/logo.svg" width="120" alt="Logo do ARA 1281"></p>

> **Sua maratona de status de 90 minutos, precificada.** Uma clínica local
> de reuniões que encontra os gargalos — longa demais, gente demais, sem
> pauta, sem decisão — e mostra quanto um formato enxuto economizaria.

Parte da família ARA (12xx Trabalho, Negócios & Produção). Local e
privado: roda só em `127.0.0.1:12810`, com zero dependências, sem conta,
sem telemetria e sem rede externa. Não lê calendário nenhum e não sabe
o salário de ninguém — só raciocina sobre números que você digita.

## O que faz

Para cada reunião que você descreve (título, duração em minutos,
participantes, recorrente?, % de sessões com pauta, decisões tomadas,
atraso médio no início, tem ata?, custo-hora médio por pessoa), calcula:

- **Score de saúde 0–100** com faixa (saudável / atenção / estressada / crítica);
- **Gargalos detectados**: longa demais (>60 min), gente demais (>8),
  sem pauta (<50% das sessões), sem decisão, série recorrente nunca
  revisada, começos atrasados (>5 min), sem ata — cada um com severidade
  e os pontos de saúde que custa;
- **Custo estimado** por sessão e por mês (duração × participantes ×
  custo-hora × sessões/mês) e pessoas-hora;
- **Economia potencial** de um formato enxuto (teto de 45/30 minutos e
  8 participantes), por sessão e por mês, em dinheiro e %;
- **Recomendações priorizadas** (encurtar, cortar convidados, exigir
  pauta, terminar com decisões, revisar recorrentes, começar no horário,
  escrever ata, tentar assíncrono) ordenadas pelo impacto do gargalo.

A página web é um dashboard escuro premium com neon rosa: medidor de
saúde como herói, lista dos principais gargalos, um cartão por reunião e
um formulário para diagnosticar a sua reunião. Interface completa em
**inglês (padrão), português e espanhol**, com seletor visível e
preferência salva em `localStorage`.

## Demo (saída real, reuniões fictícias)

```text
$ ./bin/ara1281 demo --lang pt
ARA 1281 Meeting Consultant — demo (reuniões fictícias) (2026-12-17)
Reuniões: 8 · Saúde média: 49.38/100 · 361 pessoas-hora/mês
Custo/mês: 24991.25 · Economia potencial/mês: 16270 (65.1%)

Reuniões (saúde / gargalos / custo por sessão):
  Daily standup              health  90  healthy  15min x6  cost 90  [—]
  Weekly status marathon     health   0  critical 90min x14  cost 1575  [too_long, too_many_people, no_decision, no_agenda, late_start, no_minutes, recurring_unreviewed]
  Product planning           health  76  watch    60min x7  cost 630  [—]
  All-hands broadcast        health  16  critical 60min x48  cost 2640  [too_many_people, no_decision, late_start, recurring_unreviewed]
  Design critique            health  95  healthy  45min x5  cost 300  [—]
  Legacy committee           health   0  critical 120min x11  cost 1540  [too_long, no_agenda, no_decision, late_start, too_many_people, no_minutes, recurring_unreviewed]
  Sales pipeline review      health  46  stressed 50min x9  cost 637.5  [too_many_people, no_minutes]
  Quick unblock pair         health  72  watch    25min x3  cost 81.25  [no_minutes]

Gargalos: 21 too_long=2 too_many_people=4 no_agenda=2 no_decision=3 recurring_unreviewed=3 late_start=3 no_minutes=4
Pior: Weekly status marathon · Mais saudável: Design critique
Recomendações (ordem de prioridade): trim_invitees, write_minutes, end_with_decisions, review_recurring, start_on_time, shorten, require_agenda
```

![Print do dashboard](assets/print.png)

![Gráfico de saúde](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, zero dependências.

```sh
./bin/ara1281 demo                                  # demo offline
./bin/ara1281 demo --lang pt                        # relatório em PT (en|pt|es)
./bin/ara1281 diagnose exemplo/reunioes.json         # diagnostica suas reuniões
./bin/ara1281 diagnose exemplo/reunioes.json --json  # diagnóstico completo em JSON
./bin/ara1281 grafico                               # imprime o gráfico SVG
./bin/ara1281 serve                                 # http://127.0.0.1:12810/
./bin/ara1281 --version
make check                                          # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de reuniões, ou `{"meetings":[...]}`. Cada
reunião: `title`, `durationMin`, `participants`, `agendaPct` (0–100),
`decisions`, e opcionalmente `recurring`, `avgDelayMin`, `hasMinutes`,
`hourlyCost` (por pessoa-hora), `occurrencesPerMonth`,
`reviewedRecently`. Veja [`exemplo/reunioes.json`](exemplo/reunioes.json).

## API (só local)

| Rota | Descrição |
|---|---|
| `GET /` | Dashboard trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1281","porta":12810}` |
| `GET /api/demo` | Diagnóstico das 8 reuniões fictícias da demo |
| `POST /api/diagnose` | Diagnostica `{"meetings":[...]}` do corpo da requisição |

## Testes

```sh
node --test tests/*.test.ts   # ou: make test
```

16 testes: pontuação e cada gargalo, aritmética de custo/economia, demo
e gráfico determinísticos, rejeição de entradas inválidas, contrato da
API HTTP e cobertura trilíngue (mesmo conjunto de chaves i18n em
EN/PT/ES, seletor + `localStorage` + inglês padrão no HTML servido, e os
três READMEs se linkando).

## Privacidade

Tudo roda na sua máquina. O servidor escuta só em `127.0.0.1`, não há
requisições externas, CDN, telemetria nem conta. Os números das suas
reuniões nunca saem do processo.

## Limites honestos

- O consultor só raciocina sobre números que você digita: não lê
  calendário, não observa reunião nenhuma e não sabe salários reais. Se
  as entradas são chutes, o diagnóstico é um chute com aritmética.
- Os limiares (60 minutos, 8 pessoas, 50% de pauta…) são regras
  práticas, não leis; um workshop de 90 minutos com decisões pode ser
  trabalho saudável.
- A "economia potencial" supõe que o formato enxuto mantém o mesmo
  valor — ela precifica tempo, não resultados. Cortar quem precisa
  decidir não é economia.
- As reuniões da demo são fictícias, com data de referência fixa
  (2026-12-17).

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
