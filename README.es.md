# ARA 1281 · Consultor de Reuniones

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![Demo de ARA 1281](assets/demo.gif)

<p align="center"><img src="assets/logo.svg" width="120" alt="Logo de ARA 1281"></p>

> **Tu maratón de estado de 90 minutos, con precio.** Una clínica local de
> reuniones que encuentra los cuellos de botella — demasiado larga,
> demasiada gente, sin agenda, sin decisión — y muestra cuánto ahorraría
> un formato más ligero.

Parte de la familia ARA (12xx Trabalho, Negócios & Produção). Local y
privado: funciona solo en `127.0.0.1:12810`, con cero dependencias, sin
cuenta, sin telemetría y sin red externa. No lee ningún calendario ni
conoce salarios: solo razona sobre las cifras que escribes.

## Qué hace

Para cada reunión que describes (título, duración en minutos,
participantes, ¿recurrente?, % de sesiones con agenda, decisiones
tomadas, retraso medio al empezar, ¿tiene acta?, costo-hora medio por
persona), calcula:

- **Puntuación de salud 0–100** con banda (saludable / atención /
  estresada / crítica);
- **Cuellos de botella detectados**: demasiado larga (>60 min),
  demasiada gente (>8), sin agenda (<50% de las sesiones), sin decisión,
  serie recurrente nunca revisada, inicios tardíos (>5 min), sin acta —
  cada uno con severidad y los puntos de salud que cuesta;
- **Costo estimado** por sesión y por mes (duración × participantes ×
  costo-hora × sesiones/mes) y personas-hora;
- **Ahorro potencial** de un formato ligero (tope de 45/30 minutos y 8
  participantes), por sesión y por mes, en dinero y %;
- **Recomendaciones priorizadas** (acortar, recortar invitados, exigir
  agenda, terminar con decisiones, revisar recurrentes, empezar a
  tiempo, escribir acta, probar asíncrono) ordenadas por impacto.

La página web es un panel oscuro premium con neón rosa: medidor de
salud como héroe, lista de los principales cuellos de botella, una
tarjeta por reunión y un formulario para diagnosticar tu reunión.
Interfaz completa en **inglés (predeterminado), portugués y español**,
con selector visible y preferencia guardada en `localStorage`.

## Demo (salida real, reuniones ficticias)

```text
$ ./bin/ara1281 demo --lang es
ARA 1281 Meeting Consultant — demo (reuniones ficticias) (2026-12-17)
Reuniones: 8 · Salud media: 49.38/100 · 361 personas-hora/mes
Costo/mes: 24991.25 · Ahorro potencial/mes: 16270 (65.1%)

Reuniones (salud / cuellos de botella / costo por sesión):
  Daily standup              health  90  healthy  15min x6  cost 90  [—]
  Weekly status marathon     health   0  critical 90min x14  cost 1575  [too_long, too_many_people, no_decision, no_agenda, late_start, no_minutes, recurring_unreviewed]
  Product planning           health  76  watch    60min x7  cost 630  [—]
  All-hands broadcast        health  16  critical 60min x48  cost 2640  [too_many_people, no_decision, late_start, recurring_unreviewed]
  Design critique            health  95  healthy  45min x5  cost 300  [—]
  Legacy committee           health   0  critical 120min x11  cost 1540  [too_long, no_agenda, no_decision, late_start, too_many_people, no_minutes, recurring_unreviewed]
  Sales pipeline review      health  46  stressed 50min x9  cost 637.5  [too_many_people, no_minutes]
  Quick unblock pair         health  72  watch    25min x3  cost 81.25  [no_minutes]

Cuellos de botella: 21 too_long=2 too_many_people=4 no_agenda=2 no_decision=3 recurring_unreviewed=3 late_start=3 no_minutes=4
Peor: Weekly status marathon · Más saludable: Design critique
Recomendaciones (orden de prioridad): trim_invitees, write_minutes, end_with_decisions, review_recurring, start_on_time, shorten, require_agenda
```

![Captura del panel](assets/print.png)

![Gráfico de salud](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, cero dependencias.

```sh
./bin/ara1281 demo                                  # demo sin conexión
./bin/ara1281 demo --lang es                        # informe en ES (en|pt|es)
./bin/ara1281 diagnose exemplo/reunioes.json         # diagnostica tus reuniones
./bin/ara1281 diagnose exemplo/reunioes.json --json  # diagnóstico completo en JSON
./bin/ara1281 grafico                               # imprime el gráfico SVG
./bin/ara1281 serve                                 # http://127.0.0.1:12810/
./bin/ara1281 --version
make check                                          # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de reuniones, o `{"meetings":[...]}`. Cada
reunión: `title`, `durationMin`, `participants`, `agendaPct` (0–100),
`decisions`, y opcionalmente `recurring`, `avgDelayMin`, `hasMinutes`,
`hourlyCost` (por persona-hora), `occurrencesPerMonth`,
`reviewedRecently`. Ver [`exemplo/reunioes.json`](exemplo/reunioes.json).

## API (solo local)

| Ruta | Descripción |
|---|---|
| `GET /` | Panel trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1281","porta":12810}` |
| `GET /api/demo` | Diagnóstico de las 8 reuniones ficticias de la demo |
| `POST /api/diagnose` | Diagnostica `{"meetings":[...]}` del cuerpo de la petición |

## Pruebas

```sh
node --test tests/*.test.ts   # o: make test
```

16 pruebas: puntuación y cada cuello de botella, aritmética de
costo/ahorro, demo y gráfico deterministas, rechazo de entradas
inválidas, contrato de la API HTTP y cobertura trilingüe (mismo
conjunto de claves i18n en EN/PT/ES, selector + `localStorage` + inglés
predeterminado en el HTML servido, y los tres README enlazándose).

## Privacidad

Todo funciona en tu máquina. El servidor escucha solo en `127.0.0.1`, no
hay peticiones externas, CDN, telemetría ni cuenta. Las cifras de tus
reuniones nunca salen del proceso.

## Límites honestos

- El consultor solo razona sobre cifras que escribes: no lee
  calendarios, no observa reuniones y no conoce salarios reales. Si las
  entradas son suposiciones, el diagnóstico es una suposición con
  aritmética.
- Los umbrales (60 minutos, 8 personas, 50% de agenda…) son reglas
  prácticas, no leyes; un taller de 90 minutos con decisiones puede ser
  trabajo saludable.
- El "ahorro potencial" supone que el formato ligero mantiene el mismo
  valor: pone precio al tiempo, no a los resultados. Recortar a quien
  debe decidir no es ahorro.
- Las reuniones de la demo son ficticias, con fecha de referencia fija
  (2026-12-17).

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
