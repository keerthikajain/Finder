# Finder — Voice-first inventory search & guided picking

**Find the right item. Locate the right shelf. Keep the team moving.**

Finder is a voice-assisted inventory locator for stores, stockrooms and warehouses. It helps new staff locate products using the business's saved catalogue, understand where to pick them, and report incorrect locations without guessing or changing stock accidentally.

Built for the **Gnani AI internship challenge**, Finder connects **Gnani Prisma (speech-to-text)** and **Gnani Timbre (text-to-speech)** to a React + FastAPI application.

> **Status:** Working pilot with automated tests and deployable source. Public HTTPS deployment, real-device voice performance and live Gnani acceptance must be verified separately. This is not yet a production-scale warehouse management system.

## The problem

In busy stores and warehouses, new workers may know what a product is called but not where it is kept. Nicknames, model variants, multiple catalogues and changing shelf locations make searching slow. Repeatedly asking an experienced worker interrupts both people.

Finder aims to make that knowledge easier to access: ask for an item, get the location from a saved catalogue, clarify ambiguous matches, and follow a guided picking workflow.

## Demo

- **Live application:** _Link will be added after deployment and HTTPS/device testing._
- **Demo video:** _Link will be added after recording._
- **Repository access:** This repository is private during challenge review; organisers can be invited as GitHub collaborators.

For a walkthrough using synthetic items, see [Store workflow](docs/store_workflow.md) and [Demo guide](docs/demo_and_interview.md).

## Key capabilities

- **Voice and typed search:** Ask for a product and receive a database-backed result; no invented shelf assignments.
- **Gnani-powered speech:** Prisma transcribes spoken requests, and Timbre reads supported responses and guidance aloud when configured.
- **Multilingual workflows:** Language controls for English, Hindi and Hinglish, with additional Telugu-related implementation and test coverage. Language quality and exact support must be checked on the deployed build with real speakers; Hinglish remains experimental.
- **Multi-item requests:** Search for several items together; resolve unclear models, sizes or variants rather than silently choosing.
- **Guided picking:** See recorded locations, use voice/manual controls, and verify items and placements with scans or explicit manual checks.
- **Owner and staff accounts:** Separate catalogue management from staff search, picking and issue reporting.
- **Location corrections:** Staff can flag suspected errors; authorised owner review and confirmation determine when stored locations change.
- **Catalogue and stock tools:** Import CSV/XLSX, map columns, preview changes, manage product variants and placements, and audit explicitly confirmed stock operations.
- **Multiple business types:** Support mixed catalogues and examples for appliances, clothing, footwear, home essentials and grocery.

Search, scans and picking confirmations **do not automatically reduce stock**. Quantity changes are recorded through separate authorised operations.

## How Gnani AI fits in

```text
Worker speaks
     ↓
Browser microphone → Finder backend → Gnani Prisma STT
     ↓
Transcript + catalogue matching / clarification
     ↓
Verified product and saved location
     ↓
Gnani Timbre TTS → Spoken response / picking guidance
```

The **Gnani API key stays on the backend**. Text search remains an option if voice access is unavailable. Speech recognition is not treated as proof that an item was found or that a stock/location update should be saved.

See [Voice testing and acceptance](docs/voice_testing.md) for test scenarios, fallback behaviour and live-validation limitations.

## Technology

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Data | SQLite with persistent storage |
| Speech-to-text | Gnani Prisma |
| Text-to-speech | Gnani Timbre |
| Testing | Pytest, frontend tests, GitHub Actions |
| Deployment | Docker / Compose, Python backend serving the app |

## Run locally (Windows + VS Code)

Install **Python** and **Node.js**, then open the repository root (the folder containing `backend`, `frontend` and `scripts`).

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend/requirements-lock.txt
npm ci --prefix frontend
.\.venv\Scripts\python.exe scripts\start_local.py
```

On first launch, create an owner account with a password of at least 12 characters. The launcher can prompt securely for Gnani configuration; **never commit an API key**. Without voice configuration, typed search and catalogue management are still available.

Open the local address shown by Vite (typically `http://127.0.0.1:5173`), complete Business setup and import a catalogue. New databases start empty by default; synthetic records are used only when explicitly enabled or imported.

For setup details and expected workflows, read [Store workflow](docs/store_workflow.md).

## Run tests

```powershell
.\.venv\Scripts\python.exe -m pytest backend/tests -q
npm test --prefix frontend
npm run build --prefix frontend
```

Automated tests check application logic and mocked voice integrations. They **do not** establish real-world recognition accuracy, mobile microphone reliability or successful live provider access.

## Deployment and security

Finder requires a **running Python backend**; hosting only the static frontend is insufficient for authentication, persistent catalogue data or Gnani calls.

For the SQLite pilot, use one application instance, HTTPS and a persistent disk. Keep `GNANI_API_KEY` in the host's private environment, set secure cookies behind HTTPS, provision the owner securely, and validate backup/restore plus phone microphone/camera access before handing out a demo link.

See [Deployment instructions](docs/deployment.md) and [Release checklist](docs/release_checklist.md).

## Scope and limitations

This release focuses on a pilot installation with a persistent catalogue and controlled owner/staff workflows. It does **not** claim automatic physical stock sensing, ERP synchronisation, indoor route navigation, multi-tenant enterprise scaling or verified production voice accuracy.

The application uses synthetic records for challenge demonstrations. Any measurable accuracy, latency or usability result should be based on recorded tests, not assumptions.

---

**Finder** — a practical voice-first interface for finding and picking inventory, built with Gnani AI.
