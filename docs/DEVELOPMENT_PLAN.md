# Taveloop Labs — Development Plan

**Version:** 1.1  
**Date:** 17 October 2026  
**Purpose:** Build plan, page-by-page content specification, and implementation stack for the Taveloop Labs website.

## 1. Product direction

Build a clear, trustworthy website for a small digital studio. The site should help a visitor recognize a service that fits, understand how the engagement works, and send a safe first enquiry. The first working build is a local prototype. The next implementation phase turns the approved prototype and Figma designs into a maintainable, secure web application.

The four proposed service lines are **websites and digital presence**, **custom business tools**, **workflow automation**, and **government application guidance**. These are an explicit working assumption because the original blueprint text was not available in the referenced conversation. Confirm the offer list before production copy is finalized.

Government application guidance must always stay within these boundaries:

- The applicant controls their account, credentials, payments, and final submission.
- Taveloop Labs never requests a password, PIN, OTP, recovery code, or account access.
- Taveloop Labs' service fee is quoted separately from any official fee.
- Official charges are confirmed with the authority and paid directly through its official channel.
- The relevant authority makes the decision. No approval or processing-time promise is made.
- MVP guidance is explanation, checklist preparation, and user-directed form preparation only. No application is signed or submitted by Taveloop Labs.

The reconciliation product remains out of the MVP and out of public navigation.

The product requirements are captured in this implementation plan as well as in the companion [PRD](../PRD.md). This plan is intended to stand on its own for implementation: it includes personas, scope, functional and nonfunctional requirements, form fields, user journeys, request statuses, admin operations, privacy/security, analytics, and acceptance criteria. Its exact page copy and technical delivery details follow below.

### Requirements baseline

**Product outcome:** A prospective client can understand the studio's service offer, choose a relevant next step, submit a safe enquiry, and receive an honest confirmation. A coordinator can review and triage the request. The local prototype demonstrates this flow only; production use requires a server-backed request store and authenticated staff tools.

**Personas**

| Persona | Need | Product response |
|---|---|---|
| Small business owner | Credible web presence or a focused tool, without technical jargon | Explain service fit and scope in plain language; make an enquiry easy |
| Operations lead | Reduce repetitive work while keeping suitable human review | Describe automation discovery and responsible controls |
| Individual seeking application guidance | Understand an official process without losing privacy or control | Explain safe guidance boundaries, separate fees, and applicant-led submission |
| Taveloop Labs coordinator | Review, clarify, quote, and track enquiries | Provide a local demonstration desk now and a secure authenticated workflow in production |

**MVP scope:** Responsive public pages, four service lines, FAQ and process content, safe request intake, local confirmation/reference, local request desk, status changes, private notes, and local JSON export. The request desk and all submissions in the current prototype are browser-local demonstrations and are not real client operations.

**Out of scope:** Reconciliation/bookkeeping or financial-data workflows; payments; file or identity-document uploads; government portal sign-in; submitting an application for a client; client/staff accounts in the prototype; production hosting or notifications; third-party tracking; unsupported testimonials, guarantees, or government affiliation.

**Functional requirements**

| ID | Requirement |
|---|---|
| FR-01 | Show the studio purpose, services, process, FAQs, privacy/safe-sharing information, and a clear request action. |
| FR-02 | Each service call to action selects the matching service in the request form. |
| FR-03 | Navigation works with keyboard and touch; mobile menu state is announced accessibly. |
| FR-04 | Avoid unverified results, fabricated testimonials, government affiliation, and outcome guarantees. |
| FR-05 | Clearly label the local prototype and explain local-only storage before submission and in confirmation. |
| FR-06 | Validate required request fields and provide understandable field-level errors. |
| FR-07 | Require name, email, service, summary, and safety/privacy acknowledgements; phone and location remain optional. |
| FR-08 | Show a high-level process-type field only for government guidance and warn against entering sensitive details. |
| FR-09 | Provide no attachment or upload field. |
| FR-10 | In the prototype, create a reference and `New` record in browser storage; do not imply it reached the studio. In production, confirm only after server persistence succeeds. |
| FR-11 | Separate the Taveloop service fee from official charges and direct users to the authority's official channel for current charges. |
| FR-12 | State that the relevant authority decides the outcome; no approval or processing-time promises. |
| FR-13 | List local prototype requests newest first with reference, date, service, contact, and status. |
| FR-14 | Filter request records by status. |
| FR-15 | Support the lifecycle defined in section 5; production must enforce permitted transitions. |
| FR-16 | Allow clearly labeled internal notes that are never presented as client messages. |
| FR-17 | Allow JSON export for local prototype review only. |
| FR-18 | Label the desk as local and unauthenticated; production admin routes require staff authentication, authorization, and audit history. |

**Form fields and limits**

| Field | Requirement |
|---|---|
| Full name | Required; text, 2–100 characters |
| Email | Required; valid email, maximum 254 characters |
| Phone | Optional; text, maximum 40 characters |
| Service | Required; one of the four approved catalogue choices |
| Application/process type | Conditional on government guidance; optional high-level text, maximum 100 characters |
| Location/time zone | Optional; text, maximum 100 characters |
| Summary | Required plain text, 20–1,200 characters; warn users not to include sensitive details |
| Safe-sharing acknowledgement | Required checkbox confirming credentials, OTPs, identity numbers, and sensitive documents will not be submitted |
| Privacy acknowledgement | Required checkbox describing the local prototype behavior; production wording must match reviewed policy |

Never request or store passwords, PINs, one-time or recovery codes, government account access, identity numbers, payment-card data, or uploaded files. Reject unexpected fields in the production API.

**User journeys:** (1) A visitor chooses a service, submits a concise safe enquiry, sees a local reference, and a coordinator triages it. (2) A government-guidance visitor reads the boundaries, submits only high-level context, retains control of the official account and submission, and sees the no-guarantee/fee distinction again. (3) A coordinator reviews the local list, filters it, updates a status, adds an internal note, or exports demonstration data.

**Nonfunctional and operational requirements**

| ID | Requirement |
|---|---|
| NFR-01 | Responsive from 320 CSS pixels with no horizontal page scrolling. |
| NFR-02 | Semantic structure, labeled controls, keyboard access, visible focus, sufficient contrast, announced status updates, and reduced-motion support. |
| NFR-03 | The local prototype requires no third-party framework, font, tracker, or remote media to run. |
| NFR-04 | Collect the minimum necessary data; transmit no request data or analytics from the prototype. |
| NFR-05 | Render user input as text; expose local-storage limits; keep secrets and credentials out of source code. |
| NFR-06 | Support current evergreen desktop and mobile browsers with JavaScript enabled. |
| NFR-07 | Keep the prototype's HTML, CSS, and JavaScript separated and provide local run instructions. |
| NFR-08 | Invalid or unavailable local-storage data must not prevent public pages from rendering. |

Production additionally requires HTTPS, server-side validation, rate limits and bot controls, secure staff sessions with MFA and role checks, CSRF protection where applicable, audit logs, encrypted backups, data-retention/deletion procedures, incident handling, verified notifications, and reviewed jurisdiction-specific privacy and terms. Begin with no third-party analytics; any future aggregate measurement must exclude all personal details and request content.

## 2. Selected technology

| Layer | Choice | Why it fits |
|---|---|---|
| Front end | **TypeScript + Next.js (React, App Router)** | Server-rendered public pages, strong SEO defaults, accessible reusable components, and a clear path from the current static prototype to page routes |
| Styling | **CSS Modules + CSS custom properties** | Keeps the current custom visual style and design tokens, without adding a component framework that could constrain the brand |
| Back end | **Python + FastAPI REST API** | A Python API for public intake and staff operations, with typed request models, server validation, and an OpenAPI contract |
| Database | **PostgreSQL + SQLAlchemy ORM + Alembic migrations** | Relational request lifecycle, audit history, and staff ownership with Python-native persistence and schema migration tools |
| API contract | FastAPI OpenAPI schema with TypeScript API client/types for the web app | Defines the boundary between the TypeScript frontend and Python backend; Pydantic validates incoming data on the server |
| Repository | Polyglot monorepo | Keeps the Next.js app and Python API together while managing JavaScript and Python dependencies in their respective apps |

### Target repository layout

```text
taveloop-labs/
├── apps/
│   ├── web/                 # Next.js + TypeScript public website and admin UI
│   └── api/                 # Python + FastAPI REST API
│       ├── app/              # API routes, schemas, services, and persistence
│       ├── alembic/          # PostgreSQL schema migrations
│       └── pyproject.toml    # Python dependencies and tooling
├── packages/
│   ├── ui/                  # Shared site components and design tokens
│   └── api-client/          # TypeScript client/types generated from the OpenAPI contract
├── docs/                    # PRD, development plan, privacy and operating notes
├── prototype/               # Current no-build local prototype, until migration is complete
├── .github/workflows/       # Build, lint, and deployment workflows
└── README.md
```

The repository starts with the current runnable prototype and planning documents. The migration to `apps/web` and `apps/api` is a planned milestone, not a claim that a production backend already exists. Pydantic validates API requests, and the FastAPI OpenAPI schema supplies the TypeScript client and types used by the web app.

## 3. Exact sitemap

### Public pages

| Route | Page | Release |
|---|---|---|
| `/` | Home | MVP |
| `/services` | Services overview | MVP |
| `/services/websites` | Websites & digital presence | MVP |
| `/services/business-tools` | Custom business tools | MVP |
| `/services/workflow-automation` | Workflow automation | MVP |
| `/services/application-guidance` | Government application guidance | MVP, after jurisdiction review |
| `/how-it-works` | Engagement process | MVP |
| `/about` | Studio and approach | MVP |
| `/request` | Service request form and confirmation | MVP |
| `/faq` | Frequently asked questions | MVP |
| `/privacy` | Privacy notice | Required before live collection |
| `/terms` | Terms of service | Required before paid production work |

### Staff-only pages

| Route | Page | Release |
|---|---|---|
| `/admin/sign-in` | Staff sign-in with MFA | Backend milestone |
| `/admin/requests` | Authenticated request inbox, filters, assignment | Backend milestone |
| `/admin/requests/[requestId]` | Request details, status history, private notes | Backend milestone |

The current prototype's local request desk is a demonstration dialog and does not count as the production admin pages above. It must never be presented as a secure hosted admin tool.

## 4. Exact page contents

### 4.1 Home — `/`

**Purpose:** Explain Taveloop Labs at a glance and route visitors to the right service or request form.

1. **Header:** Taveloop Labs wordmark; links “Services,” “How it works,” “Our approach,” “FAQs”; lime “Start a request” button.
2. **Hero eyebrow:** “A small digital studio for useful ideas.”
3. **Hero title:** “Make the next move feel simple.”
4. **Hero body:** “We turn everyday friction into clear digital experiences — from your first website to the workflows that keep your work moving.”
5. **Hero actions:** “Explore what we do” and “See how we work.”
6. **Hero visual caption:** “Small steps, better systems.” Use the existing abstract idea-in-motion illustration.
7. **Positioning strip:** “Good technology should make the next step clearer.”
8. **Service preview:** Four cards, each with a one-sentence description and service-specific CTA:
   - “Websites & digital presence” — “Make a strong first impression with a clear, responsive home for your business or idea.”
   - “Custom business tools” — “Turn a clunky manual task into a focused form, dashboard, or lightweight internal tool.”
   - “Workflow automation” — “Make repetitive work flow better, with sensible checks and people still in control.”
   - “Application guidance” — “Understand an official process, organize a checklist, and prepare for a user-led submission.”
9. **Safety band:** State that the applicant controls their official account/submission, credentials and OTPs are never requested, official fees are separate, and approvals are not promised.
10. **Process preview:** “Tell us the tricky bit,” “Find the right next step,” “Make it useful.” Link to `/how-it-works`.
11. **Studio preview:** “Technology with a human pulse.” Include the paragraph from `/about` below.
12. **FAQ preview:** Link to the five questions in `/faq`.
13. **Final CTA:** “What are you hoping to make easier?” Button “Start a request.”
14. **Footer:** Wordmark, short studio description, links to services/process/about/FAQ/privacy/terms, and a prototype/live status notice.

### 4.2 Services overview — `/services`

**Title:** “Practical help. Built around you.”  
**Intro:** “Start with the challenge in front of you. We’ll help shape a sensible next step, then build only what earns its place.”

Show four service cards linking to the corresponding detail pages. Follow with a “Not sure which fits?” prompt explaining that a short enquiry is enough to begin. End with the service request CTA. Application guidance card repeats the safe-sharing and no-guarantee boundary.

### 4.3 Websites & digital presence — `/services/websites`

**Title:** “A clear home for your idea.”  
**Intro:** “We design and build responsive websites that make your offer easy to understand and the next step easy to take.”

Sections:

- **Good fit for:** A new business, service, event, or initiative that needs a clear online presence.
- **What we can make:** Landing pages, small business websites, content structure, responsive layouts, enquiry forms, and agreed integrations.
- **How a project moves:** Understand the audience and goal; agree page list and content; create the design; build and review; prepare the handoff.
- **What we agree up front:** Page count, content supplied, revisions, integrations, launch support, hosting, and ongoing maintenance.
- **CTA:** “Tell us what your website needs to do.”

Do not claim a guaranteed search ranking, traffic result, or sales outcome.

### 4.4 Custom business tools — `/services/business-tools`

**Title:** “A useful tool for the work behind the scenes.”  
**Intro:** “When a spreadsheet or repeated handoff stops being enough, we can shape a focused digital tool around the way your team works.”

Sections:

- **Good fit for:** Small internal workflows that need a form, dashboard, or structured handoff.
- **Examples:** Enquiry intake, task tracking, simple operational dashboards, and lightweight internal portals.
- **How we work:** Map the current task; identify users and permissions; define the smallest useful version; prototype; build and review.
- **Boundaries:** No reconciliation or bookkeeping product in this MVP. Sensitive regulated data is not accepted without a separate privacy and security review.
- **CTA:** “Describe the task you want to improve.”

### 4.5 Workflow automation — `/services/workflow-automation`

**Title:** “Let the routine take a better route.”  
**Intro:** “We help identify repetitive, rule-based work and explore a practical automation with clear checks and people still in control.”

Sections:

- **Good fit for:** Repetitive copying, reminders, routing, or status updates with clear rules.
- **Possible outcomes:** A workflow map, small automation prototype, and handoff notes.
- **Responsible automation:** Keep human review for important decisions; show failure cases; use the minimum access required; do not collect account credentials through the website.
- **Next step:** A discovery conversation to confirm which systems and rules are involved.
- **CTA:** “Map a workflow with us.”

### 4.6 Government application guidance — `/services/application-guidance`

**Title:** “Understand the steps. Keep control of your application.”  
**Intro:** “We can help explain an official process, prepare a checklist, and help you organize information for a submission that you complete yourself.”

Prominent notice, before the request CTA:

> Taveloop Labs is an independent service, not a government agency. You keep control of your official account and submit through the authority’s official channel. We never ask for passwords, PINs, one-time codes, recovery codes, or account access. Our assistance fee is separate from official fees. The authority decides the outcome; we cannot guarantee approval or processing time.

Sections:

- **What guidance may include:** Explain published steps; identify a checklist; help the applicant organize non-sensitive information; answer process questions.
- **What it does not include:** Signing in to an official account; receiving credentials or OTPs; making an official payment; signing or submitting on the applicant’s behalf; legal advice; approval or processing-time guarantees.
- **What to prepare for an enquiry:** The name of the process at a high level, the step that is unclear, and a safe description of the question. Do not provide identification numbers or document scans.
- **Official fees:** “Confirm current charges with the relevant authority and pay through its official channel. Any Taveloop Labs service fee will be explained separately before work begins.”
- **CTA:** “Ask a question about application guidance.”

Do not name specific application categories until the operating jurisdiction and allowed scope are confirmed.

### 4.7 How it works — `/how-it-works`

**Title:** “From ‘what if?’ to ‘here it is.’”  
**Intro:** “Good work starts with listening. We make the path visible before we build.”

1. **Tell us the tricky bit:** “Share the outcome you need and what feels stuck. A rough idea is plenty.”
2. **Find the right next step:** “We ask a few useful questions, agree what fits, and explain the scope and service fee.”
3. **Make it useful:** “We build or guide with you, keep the process understandable, and learn as we go.”

Add a short “Before work begins” section: agreed scope, deliverables, fee, timing, and any third-party or official charges are clarified first. CTA: “Start a request.”

### 4.8 About — `/about`

**Title:** “Technology with a human pulse.”  
**Lead:** “Taveloop Labs is a place for useful ideas to take shape. We bring thoughtful design and practical technology together, so the result feels less like ‘more software’ and more like a better way to get somewhere.”
**Body:** “We like clear questions, small experiments, and tools that leave people feeling capable.”

Use no fabricated team biographies, testimonials, client logos, awards, or years-in-business claims. Add verified founder/team details only when supplied and approved.

### 4.9 Request — `/request`

**Title:** “What are you hoping to make easier?”  
**Intro:** “Tell us a little about it. No polished brief needed — just the part you’d like to move forward.”

Fields: name (required), email (required), phone (optional), service (required), high-level application/process type (optional and only for government guidance), location/time zone (optional), summary (required, 20–1,200 characters), safe-sharing acknowledgement (required), privacy notice acknowledgement (required). No uploads.

Before submit, explain whether this is a live or demo request. In the current local prototype, say it stays in the browser and is not sent. After backend launch, state the verified response channel and retention summary. On successful production submission, show a reference and the next-step expectation; do not claim an email was sent unless delivery was confirmed.

### 4.10 FAQ — `/faq`

Provide these questions and answers:

- **Do I need a complete plan before I get in touch?** “No. A sentence about what you’re trying to improve is enough. We can work out the right questions together.”
- **How do you price a project?** “We first understand the scope, then explain Taveloop Labs’ service fee and what it covers before work begins. Any third-party or official charges are separate and clearly identified.”
- **Can you submit a government application for me?** “No. We can explain a process and help you prepare, but you keep control of your official account and submit through the relevant authority. We never ask for your password, PIN, or one-time code, and the authority makes the decision.”
- **Are official fees included in your service fee?** “No. If official charges apply, they are separate from our assistance fee. Confirm current charges with the relevant authority and pay through its official channel.”
- **How long will a project take?** “Timing depends on the agreed scope and the information available. We’ll discuss a realistic schedule before work begins. Government decisions and processing times are outside our control.”
- **How do I share documents safely?** “Do not send passwords, OTPs, identity numbers, or sensitive documents through the public form. If a future project requires information beyond the form, we’ll agree a reviewed secure method first.”

### 4.11 Privacy — `/privacy`

Production copy must identify the legal service provider and jurisdiction before publishing. It must explain: data controller/contact; fields collected; purpose and lawful basis; processors and hosting region; retention period; access and deletion requests; security measures; analytics/cookies; children’s data handling if relevant; breach contact; and effective date. The current prototype notice must say data remains in browser storage and is not transmitted. Do not publish a placeholder as if it were reviewed legal policy.

### 4.12 Terms — `/terms`

Production copy requires jurisdiction-specific legal review. It should state the engagement and quotation process; scope changes; payment and refund terms; intellectual property; third-party tools; availability and support; limits of application guidance; no government affiliation or outcome guarantee; complaint/contact procedure; governing law; and effective date. The page is a release gate, not an invented legal agreement.

### 4.13 Admin screens — secure backend milestone

- **Sign-in:** Staff email, password/passkey, MFA step, recovery flow, security message. Never show or request applicant credentials in admin workflows.
- **Request inbox:** Search by reference/name/email, filters by status/service/created date/owner, sorted list, new-request indicator, and role-appropriate actions.
- **Request detail:** Contact and safe high-level request data, status and timestamp history, assigned coordinator, internal notes, and status-change reason. Warn staff if a user appears to have entered sensitive credentials; follow the approved incident/deletion process.

## 5. Request lifecycle

`New → Triaged → Needs information → Quoted → Accepted → In progress → Completed`

Requests may move to `Declined` or `Closed` where appropriate. Production status changes require an actor, timestamp, and audit record. “Completed” means the agreed Taveloop Labs service is complete; for government guidance it does not imply an approval.

## 6. Backend/API outline

| Method | Route | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/v1/requests` | Public, rate-limited | Validate and create a safe service request |
| `GET` | `/api/v1/services` | Public | Read the approved service catalogue |
| `POST` | `/api/v1/auth/session` | Staff | Start authenticated session with MFA |
| `DELETE` | `/api/v1/auth/session` | Staff | End session |
| `GET` | `/api/v1/admin/requests` | Authorized staff | Filter and page through request inbox |
| `GET` | `/api/v1/admin/requests/:id` | Authorized staff | Read one request and status history |
| `PATCH` | `/api/v1/admin/requests/:id` | Authorized staff | Update status, assignee, or safe internal note |

Use server-side schemas and reject unexpected fields. The request model should store only the agreed contact/context fields, status, timestamps, and audit metadata. Do not add credential/OTP, government account, ID number, payment card, or document fields.

## 7. Security, privacy, and analytics

- Validate on both client and server; render user input as text; encode logs; rate-limit public requests; add bot mitigation without collecting excess personal data.
- HTTPS for production, secure session cookies, CSRF protections where applicable, role-based admin authorization, MFA, audit logs, secret management, encrypted backups, and dependency updates.
- Keep request content out of analytics and notification subject lines. Notifications should direct authorized staff to sign in to the admin area.
- Define a retention and deletion schedule before live intake. Make export/deletion requests auditable.
- Start without third-party analytics. If aggregate funnel analytics are later approved, exclude names, email, phone, free text, application type, request references, and internal notes.
- No production deployment until the privacy notice, terms, data jurisdiction, retention, incident handling, and government-assistance operating procedure are reviewed.

## 8. Delivery milestones

1. **Confirm the brief:** approve service list, jurisdiction, application-guidance boundaries, contact identity, and response expectations.
2. **Approve content and mockups:** review page copy, desktop/mobile Figma frames, tokens, and accessibility notes.
3. **Repository foundation:** the public [Alfonce-Mulumba/Taveloop-Labs repository](https://github.com/Alfonce-Mulumba/Taveloop-Labs) now contains the local MVP and planning documents. Before production development, configure branch protection, feature branches, issue templates, CI for type/lint/build, secrets policy, and contribution/run guidance.
4. **Front-end build:** scaffold Next.js app; migrate prototype into reusable page components; implement public routes, responsive layout, metadata, and accessible navigation/forms.
5. **API and data:** scaffold FastAPI in Python; define Pydantic request/response schemas and the OpenAPI contract; configure PostgreSQL with SQLAlchemy and Alembic; add public request validation, lifecycle, audit history, and staff authorization.
6. **Admin workflow:** build authenticated inbox/detail pages, assignment, status transitions, notes, and audit display.
7. **Production readiness:** complete security/privacy/legal review, configure verified contact notifications, backups, monitoring, and retention jobs.
8. **Release:** stage content and deployment, conduct manual accessibility and cross-device walkthrough, then publish only after the production release gates pass.

## 9. Acceptance checks

- Every public route above has its specified title, body, CTA, and relevant compliance copy.
- Every service detail CTA opens `/request` with the matching service preselected.
- Government guidance page and form clearly state user control, no credential/OTP collection, separate official charges, and no outcome promise.
- Request payload is allow-listed, validated, rate-limited, and confirmed with a reference only after persistence succeeds.
- The production request desk requires an authenticated staff role and records status-change actor/time.
- Mobile layout works at 320px; all functionality is keyboard usable; focus and error messages are perceivable; reduced motion is respected.
- Privacy/terms pages contain verified provider details and reviewed policy before live collection/payment.
- No reconciliation feature, financial account import, or sensitive financial-data workflow appears in MVP navigation or models.

## 10. Decisions still needed

1. Confirm or revise the four service lines against the original blueprint.
2. Confirm operating jurisdiction and allowed government application categories.
3. Provide verified business identity, email/phone, service area, and response-time promise.
4. Confirm API client generation, staff identity/MFA approach, and the hosting/data region that fit the selected Next.js + FastAPI + PostgreSQL stack.
5. The GitHub repository is public, as requested. Decide later whether the production source should stay public and set collaborator access if additional maintainers join.
6. Supply approved logo assets/tagline and any real founder/team details.
7. Approve production privacy, retention, terms, notification, hosting, and data-region choices.

## 11. Figma mockup scope and acceptance

The Figma deliverable is a focused website component family and responsive page mockups, not a full enterprise design-system library.

### In scope

- Brand foundations based on the current CSS: paper `#F4F2EC`, ink `#242426`, lime `#D6FA56`, lilac `#D8CDF7`, green `#D6E7C2`, blue `#D2E4E9`, violet `#7968B5`, orange `#FF8865`, white `#FFFEFA`, muted text `#686866`.
- The local prototype keeps its CSS fallback stack of Aptos/Segoe UI and Georgia. Figma uses editable DM Sans and DM Serif Display because Aptos and Georgia were unavailable in the connected Figma font list.
- Reusable button, service-card, and form-field components built from local tokens because the existing codebase has no Code Connect mappings and the target file has no existing screens or local system.
- Editable frames for desktop home, mobile home, desktop services, desktop request, and mobile request, plus a core component and color-token board.
- The section hierarchy and exact copy specified in this plan.

Figma file: [Taveloop Labs — Website Mockups](https://www.figma.com/design/DEsIZI7sIsdCTyFqGz2vvS/Taveloop-Labs-Website-Mockups). The `Website Screens` page contains the five responsive screen frames; the `Taveloop Core UI` board contains palette swatches and reusable components.

**Design status:** The user is currently revising the UI. Treat the existing Figma frames and prototype styling as a provisional visual baseline until the updated designs are shared; the functional and compliance requirements in this plan remain active unless those are explicitly revised.

### Acceptance checks

- Text, buttons, inputs, cards, page sections, and layout groups remain editable Figma layers.
- Repeated cards and buttons use component instances rather than separate one-off drawings.
- Desktop and mobile frames visibly preserve the same content order, brand palette, and government-guidance boundaries.
- The request mockup does not show password, OTP, identity-number, payment-card, or upload fields.
- Official charges are visibly separate from the Taveloop service fee; approval is not promised.

### Design-system discovery result

The new Figma file was empty. The existing website has no Figma Code Connect files. Material 3 and Simple Design System libraries were available, but their component and token conventions do not match the Taveloop brand; the mockup will use local brand foundations and components rather than force a generic library theme onto the design.

## 12. Technology references

- Next.js App Router uses file-system routes and supports layouts, pages, server components, and TypeScript: [Next.js App Router documentation](https://nextjs.org/docs/app), [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages).
- FastAPI provides request handlers, Pydantic-backed validation, and an OpenAPI schema: [FastAPI first steps](https://fastapi.tiangolo.com/tutorial/first-steps/), [FastAPI types and validation](https://fastapi.tiangolo.com/python-types/).
- SQLAlchemy provides Python ORM and SQL toolkit features for persistence: [SQLAlchemy ORM](https://docs.sqlalchemy.org/en/20/orm/).
- Alembic provides database schema migrations for SQLAlchemy: [Alembic documentation](https://alembic.sqlalchemy.org/en/latest/).

