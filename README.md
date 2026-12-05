# Tajer AI — Smart Business Assistant for Small Businesses

Tajer AI is a bilingual (Arabic/English) web-platform concept intended to help small business owners in Jordan with day-to-day business decisions. The interface brings together marketing content drafting, competitor-analysis demonstrations, sales dashboards, pricing calculations, customer-reply setup, and business-health self-assessment in one place.

> **Repository scope:** This repository is a cleaned copy of the **frontend prototype supplied in the project ZIP**. It contains 10 HTML pages, shared CSS, and browser-side JavaScript. The submitted report describes a FastAPI + OpenRouter backend, but the backend source (`main.py`), Python requirements, environment configuration, and API integration code were not present in the supplied archive. Therefore, the AI features shown here are demonstrations and must not be described as live LLM integrations based on this repository alone.

## Screenshots

| Main hub | Marketing generator |
|---|---|
| ![Tajer AI main hub](docs/screenshots/main-hub.png) | ![Marketing generator](docs/screenshots/marketing-generator.png) |

| Competitor analysis | Sales dashboard |
|---|---|
| ![Competitor analysis](docs/screenshots/competitor-analysis.png) | ![Sales dashboard](docs/screenshots/sales-dashboard.png) |

## Included modules

- **Login and sign-up UI** — client-side demonstration flow; no account verification or authentication backend.
- **Store onboarding** — saves the store name in browser `localStorage`.
- **Main hub** — navigation to the business tools.
- **Sales dashboard** — Chart.js visualization using sample values embedded in JavaScript.
- **Marketing generator** — inserts the user's form values into predefined Arabic/English copy templates.
- **Smart recommendations** — displays predefined sample recommendations.
- **Competitor analysis** — shows illustrative competitor counts and prices; no live market-data source is connected.
- **Auto-reply bot** — lets the user toggle the mock bot status and add FAQ entries in the current page; it is not connected to WhatsApp, Instagram, or a messaging service.
- **Smart pricing** — calculates a suggested price using fixed JavaScript rules based on cost, current price, and a selected demand level.
- **Business health check** — calculates a simple score from the user's five self-ratings; it is not an AI diagnosis or a verified business audit.

The interface supports Arabic RTL and English LTR. Font Awesome and Google Fonts are loaded from CDNs, while Chart.js is loaded from jsDelivr on the dashboard page, so an internet connection is needed for those external resources.

## Run locally

The project has no build step and no backend requirement for the included frontend demo.

From the repository root, run:

```bash
python -m http.server 8000 --directory frontend
```

Then open [http://127.0.0.1:8000/login.html](http://127.0.0.1:8000/login.html).

You can also open `frontend/login.html` directly, but a local static server is recommended for consistent browser behavior.

## Project structure

```text
Tajer-AI/
├── README.md
├── .gitignore
├── frontend/
│   ├── login.html
│   ├── onboarding.html
│   ├── main.html
│   ├── dashboard.html
│   ├── marketing.html
│   ├── recommendations.html
│   ├── competitor.html
│   ├── bot.html
│   ├── pricing.html
│   ├── health-check.html
│   ├── css/style.css
│   └── js/
└── docs/
    ├── PROJECT_OVERVIEW.md
    ├── IMPLEMENTATION_STATUS.md
    ├── tajer-ai-final-project-report.docx
    └── screenshots/
```

## Documentation

- [`docs/PROJECT_OVERVIEW.md`](docs/PROJECT_OVERVIEW.md) — project purpose, target users, and module overview.
- [`docs/IMPLEMENTATION_STATUS.md`](docs/IMPLEMENTATION_STATUS.md) — source-based implementation audit and known gaps.
- [`docs/tajer-ai-final-project-report.docx`](docs/tajer-ai-final-project-report.docx) — the submitted final report included in the archive.

## Important limitations

- The current repository does not include a FastAPI backend or OpenRouter client. There are no `fetch()`/XHR calls from the frontend to an AI API in the supplied JavaScript files.
- Marketing and competitor outputs are hard-coded demonstration templates with a short simulated delay.
- Dashboard metrics and recommendations are sample content, not connected to a sales database.
- Login and sign-up do not create or validate user accounts.
- Data entered in onboarding is stored locally in the browser only; there is no persistent multi-user database.
- Competitor estimates are not collected from live businesses or verified market sources.
- The pricing and health-check calculations are simple heuristics and should not be treated as professional financial or business advice.

The report is retained as the team's submitted document, but its descriptions of the backend and live AI behavior are **not independently verifiable from the source files in this repository snapshot**. See the implementation audit before relying on those claims.

## Privacy

The final report names the project team. Keep this repository private unless all team members agree to public release. Do not add real business, customer, or financial data to this demo repository.
