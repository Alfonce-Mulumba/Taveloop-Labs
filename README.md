# Taveloop Labs local MVP

A no-build, responsive website prototype for the Taveloop Labs initiative. It includes a service catalogue, a guided request form, a local confirmation flow, and a browser-only request desk.

## Product and design planning

- [Product Requirements Document](PRD.md)
- [Development plan and exact page content](docs/DEVELOPMENT_PLAN.md)
- [Taveloop Labs website mockups in Figma](https://www.figma.com/design/DEsIZI7sIsdCTyFqGz2vvS/Taveloop-Labs-Website-Mockups)

The planned production stack is **TypeScript + Next.js App Router** for the front end and a **Python + FastAPI** REST API for the back end, using **PostgreSQL + SQLAlchemy + Alembic** for request data and migrations. FastAPI's OpenAPI schema is the contract between the Python API and TypeScript web app. The current folder is the runnable static prototype; this production stack is a later migration milestone. The project is published in the public [Alfonce-Mulumba/Taveloop-Labs GitHub repository](https://github.com/Alfonce-Mulumba/Taveloop-Labs).

## Current direction (dev branch)

Taveloop Labs is being repositioned as an online cyber in Nairobi: CVs and cover letters, typing, posters and logos, and government application guidance (the applicant submits). The UI is blue with light, dark and system themes. `PRD.md` and `docs/DEVELOPMENT_PLAN.md` still describe the earlier studio offers and design, and need updating.

## Run locally

From this folder, start a small local web server in PowerShell:

```powershell
py -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173). On systems without the Windows `py` launcher, use `python -m http.server 4173` or any static file server pointed at this folder. Stop the server with `Ctrl+C`.

You can also open `index.html` directly in a browser. A local server is recommended so browser storage and the request desk behave consistently.

## Try the request flow

1. Choose a service card or open **Start a request**.
2. Enter sample details and complete both acknowledgements.
3. For government application guidance, enter only a high-level application type and read the safety and fee notes.
4. Submit to receive a local reference.
5. In the footer, open **Local request desk** to filter the request, change status, add an internal note, or export JSON.

## Important prototype limits

- Requests are stored in the current browser's local storage. They are not sent to Taveloop Labs and can be seen by anyone using that browser profile.
- The request desk has no sign-in and must not be hosted as a real admin tool.
- Use sample details only. Do not enter passwords, PINs, one-time codes, identity numbers, sensitive documents, payment details, or other real client information.
- Government assistance is guidance only. Applicants retain control of official accounts, payments, and submissions. Taveloop Labs cannot guarantee an approval. Its service fee is separate from official charges.
- Reconciliation is outside this MVP.

See [`PRD.md`](PRD.md) for the full product requirements and [`docs/DEVELOPMENT_PLAN.md`](docs/DEVELOPMENT_PLAN.md) for the requirements baseline, exact page content, selected stack, API outline, and delivery milestones.

