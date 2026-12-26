# Vectra Ops — Operations Analytics, Scheduling & KPI Dashboard

![Vectra Ops Preview](./screenshots/preview.png)

**Vectra Ops** is an executive operations analytics, team scheduling, and KPI control center built with **React 19**, **Vite**, **Tailwind CSS v4**, **ApexCharts**, and **FullCalendar**.

> **Attribution:** Customized from the MIT-licensed [TailAdmin/free-react-tailwind-admin-dashboard](https://github.com/TailAdmin/free-react-tailwind-admin-dashboard) template. The original MIT license is preserved intact in [`LICENSE.md`](./LICENSE.md).

## Scheduling & Operations Calendar View

![Vectra Ops Scheduling Calendar](./screenshots/secondary.png)

## Highlights

- **Executive Operations Overview (`/`)**: Live KPI metric cards, monthly revenue throughput bar chart, quarterly KPI target radial gauge, regional demand vector map, and recent fulfillment activity table.
- **Interactive Scheduling Calendar (`/calendar`)**: FullCalendar-powered operations schedule with month/week/day views and event modal editing.
- **Analytics & Data Visualization**: ApexCharts line and bar telemetry pages (`/line-chart`, `/bar-chart`), structured data tables (`/basic-tables`), and UI component showcases.
- **Light & Dark Themes**: Seamless system-aware theme toggle built on Tailwind CSS v4 tokens.
- **Multi-Language Ready**: Powered by `i18next` with English, German, Spanish, and Arabic message bundles.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Charts & Maps:** ApexCharts (`react-apexcharts`), `jsvectormap`
- **Scheduling:** FullCalendar (`@fullcalendar/react`)
- **Language:** TypeScript

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## License

MIT — see [`LICENSE.md`](./LICENSE.md). Upstream template copyright belongs to the original `TailAdmin` contributors.
