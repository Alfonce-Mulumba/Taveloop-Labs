# Taveloop Labs Website — Product Requirements Document

**Status:** MVP definition and local prototype  
**Product:** Taveloop Labs public website and service request intake  
**Version:** 1.0  
**Date:** 17 October 2026

## 1. Product summary

Taveloop Labs is a small digital studio that helps people and organizations turn practical needs into useful digital services. Its website introduces the studio, explains its service offers, answers common questions, and gives prospective clients a safe, low-friction way to request a conversation or estimate.

The MVP is a responsive, locally runnable website with a client-side request flow and a local request-desk prototype. It is a demonstration of the experience, not a production service: submissions are held in the browser that received them, are not sent to Taveloop Labs, and are not protected by a server-side account system.

Government application guidance is limited to explanation, document checklists, and user-directed form preparation. Applicants retain control of their official accounts and submit applications themselves through official channels. Taveloop Labs must not ask for passwords, PINs, one-time codes, recovery codes, or authentication access; must state its own service fee separately from official charges; and must never promise an approval or decision.

The reconciliation product is explicitly outside this MVP. No reconciliation, bookkeeping, payment processing, or financial data upload functionality is part of this release.

## 2. Core goal and objectives

### Core goal

Help a prospective client understand whether Taveloop Labs can help, what the next step looks like, and how to submit a safe service request.

### Objectives

1. Explain the studio and its offers in plain language.
2. Convert service interest into a structured request with enough context for a useful first response.
3. Set honest expectations about scope, estimates, fees, timelines, government charges, and approval outcomes.
4. Make the request flow usable on mobile, keyboard, and assistive technology.
5. Provide a clear prototype of request triage and status handling for internal review.
6. Establish a product foundation that can later connect to a secure backend, real notification channel, and authenticated admin workspace.

### MVP success signals

- Visitors can identify a relevant service and reach the request form from every service card.
- A valid request receives a visible confirmation and a unique local reference.
- The local desk can find a submitted request and advance its status.
- Government guidance pages and form copy consistently preserve user control and distinguish studio fees from official fees.
- No credentials, OTPs, identity numbers, payment card data, or document uploads are requested.
- No analytics is transmitted in the local prototype.

## 3. Product principles

- **Clarity before conversion:** show what is included and what happens next before asking for contact details.
- **User control:** clients keep control of official accounts, submissions, payments to agencies, and final decisions.
- **Minimum necessary data:** ask only for contact details and a high-level description needed to begin a conversation.
- **Honest boundaries:** no guaranteed government outcomes, invented testimonials, or unexplained fee bundling.
- **Useful by default:** the interface should make the next step obvious without requiring an account.

## 4. Assumptions and decisions

- The brand name is **Taveloop Labs**.
- The prior assistant blueprint is referenced in the source conversation but its body was not available in the retrieved history. This PRD therefore makes the four-offer MVP explicit for review: websites, custom business tools, workflow automation, and government application guidance.
- The service area, official contact details, business address, and final legal entity are not confirmed. The prototype does not invent them. The selected production application stack is TypeScript + Next.js for the web front end and Python + FastAPI for the API, with PostgreSQL + SQLAlchemy + Alembic for persistence and migrations. Hosting, email/CRM, data region, and deployment details remain open.
- MVP requests are demonstration data stored in the visitor's own browser only. Production intake requires a backend and a published retention policy.
- The site does not accept payments, files, or application credentials.
- The reconciliation product is excluded from the MVP and its roadmap commitments.

## 5. Scope

### In scope

- Public landing page for Taveloop Labs.
- Service catalogue and service-specific calls to action.
- “How it works” process explanation.
- Studio introduction and trust/expectation statements.
- Frequently asked questions and privacy/compliance notices.
- Service request form with conditional government-guidance fields and sensitive-data warnings.
- Confirmation with generated reference number.
- Local request desk for viewing requests, filtering by status, recording an internal note, and changing status.
- Local JSON export of requests for prototype review.
- Responsive layout, keyboard support, semantic landmarks, visible focus, reduced-motion support, and basic metadata.
- Local-only run instructions.

### Out of scope

- Reconciliation product, accounting, bookkeeping, banking, payment, or financial-data workflows.
- Production hosting, domain, email delivery, CRM, payment provider, or external API integration.
- Client login, staff login, roles, or server-side authorization.
- File uploads, storage of identity documents, or government portal sign-in.
- Completing, signing, submitting, or tracking a government application on a client's behalf.
- Approval guarantees, legal representation, or claims of affiliation with a government agency.
- Public testimonials, customer logos, awards, or performance claims without verified evidence.
- Advanced analytics, advertising pixels, or cross-site tracking.

## 6. Personas

### A. Small business owner

Needs a credible website or a lightweight tool to reduce manual work. Has limited time and may not know the technical vocabulary. Wants a clear scope conversation before committing.

### B. Operations lead

Coordinates repetitive tasks across a small team and wants practical automation. Needs to understand what systems may be involved and whether a human review step remains.

### C. Individual seeking application guidance

Wants help understanding an official process or preparing a checklist. May be anxious about making a mistake. Needs strong privacy cues, a clear separation between assistance and the authority's decision, and control of all credentials and final submission.

### D. Taveloop Labs coordinator (prototype operator)

Reviews new enquiries, understands the requested service, asks for clarification, records a quote/next step, and updates the request status. In the local prototype, this is a demonstration role with no authentication; production use requires a secure staff-only system.

## 7. Sitemap and navigation

```text
Home (/)
├── Services (#services)
│   ├── Websites & digital presence
│   ├── Custom business tools
│   ├── Workflow automation
│   └── Government application guidance
├── How it works (#process)
├── About the studio (#studio)
├── FAQs (#faq)
├── Start a request (#request)
├── Privacy & safe sharing (#privacy)
└── Local request desk (prototype dialog; not a production route)
```

## 8. Service catalogue

| Offer | Typical client need | MVP description | Boundaries |
|---|---|---|---|
| Websites & digital presence | Explain an offer and help customers take the next step | Landing pages, small business sites, content structure, and responsive front-end implementation | Scope, content, hosting, maintenance, and integrations are agreed separately |
| Custom business tools | Replace an awkward spreadsheet or manual handoff | Lightweight forms, dashboards, and focused internal web tools | No financial reconciliation or sensitive regulated-data processing in MVP |
| Workflow automation | Reduce repetitive, rule-based work | Map a workflow and prototype practical automations with human review where appropriate | Access to third-party accounts is not collected through the website; feasibility is assessed first |
| Government application guidance | Understand an official process and prepare for a user-led submission | Explain steps, prepare a checklist, and help organize information the applicant provides in a safe way | No credentials or OTPs; no portal access; no submission on the client's behalf; no approval promise; official charges are paid separately to the authority |

## 9. Functional requirements

### Public experience

- **FR-01:** Show brand, purpose, service overview, process, FAQs, privacy note, and a clear request call to action.
- **FR-02:** Every service card can preselect its service in the request form.
- **FR-03:** Navigation works with keyboard and touch; mobile navigation announces its expanded state.
- **FR-04:** Service descriptions avoid unverified claims, government affiliation, guarantees, and unsupported case studies.
- **FR-05:** Provide a visible prototype notice explaining local-only request storage.

### Request intake

- **FR-06:** Validate required fields in the browser and show an understandable completion message.
- **FR-07:** Require name, email, service, project/application summary, and privacy/safe-sharing acknowledgement. Phone and location are optional.
- **FR-08:** For government guidance, show an application-type field and a clear instruction not to enter identity numbers, passwords, PINs, OTPs, recovery codes, or sensitive document details.
- **FR-09:** Do not provide an attachment or upload field.
- **FR-10:** On submission, create a reference identifier and a “New” request record in local browser storage, then show confirmation. Do not claim a message was delivered to the studio.
- **FR-11:** State that Taveloop's assistance fee is quoted separately from official charges, which are payable to the relevant authority through its official channel; do not imply the fee includes government charges.
- **FR-12:** Explain that the relevant agency alone decides whether an application is approved.

### Local request desk

- **FR-13:** Display locally stored requests newest first with reference, date, service, contact name, and current status.
- **FR-14:** Filter requests by status.
- **FR-15:** Allow status changes using the defined lifecycle.
- **FR-16:** Allow a local internal note that is not shown as a client message.
- **FR-17:** Allow export of locally stored request records to JSON.
- **FR-18:** Label the desk as a local, unauthenticated prototype and prevent product copy from presenting it as production-ready.

## 10. Nonfunctional requirements

- **NFR-01 Responsive:** usable from 320 CSS pixels upward with no horizontal page scrolling.
- **NFR-02 Accessibility:** semantic HTML, labeled form controls, keyboard access, visible focus, sufficient text contrast, status updates announced to assistive technology, and reduced-motion support.
- **NFR-03 Performance:** no third-party frameworks, fonts, trackers, or remote media are required for the local prototype.
- **NFR-04 Privacy:** collect only necessary enquiry data; no analytics or request transmission in the prototype; provide a safe-sharing notice before submission.
- **NFR-05 Security:** render user-entered values as text, not HTML; keep local storage limitations visible; use no secrets or credentials in code.
- **NFR-06 Compatibility:** work in current evergreen desktop and mobile browsers with JavaScript enabled.
- **NFR-07 Maintainability:** use separate HTML, CSS, and JavaScript files, descriptive identifiers, and documented run instructions.
- **NFR-08 Reliability:** a missing or invalid local-storage record must not prevent the public page from rendering.

## 11. Request forms and data fields

### Public service request

| Field | Required | Type / limits | Purpose |
|---|---:|---|---|
| Full name | Yes | Text, 2–100 characters | Address the enquiry |
| Email address | Yes | Email format, max 254 characters | Reply to the request |
| Phone number | No | Text, max 40 characters | Optional preferred follow-up channel |
| Service | Yes | One of four catalogue options | Route and contextualize enquiry |
| Application type | Conditional | Short text, max 100 characters; shown only for government guidance | High-level process context only |
| Location / time zone | No | Text, max 100 characters | Help coordinate a response |
| Project or question summary | Yes | Plain text, 20–1,200 characters | Understand the need and first next step |
| Safe-sharing acknowledgement | Yes | Checkbox | Confirms the user will not submit credentials, OTPs, identity numbers, or sensitive documents |
| Privacy acknowledgement | Yes | Checkbox | Confirms the user understands the local prototype behavior and that data handling must be explained before production launch |

No field requests a password, PIN, OTP, recovery code, government account identifier, national identification number, payment-card details, or file attachment. The public form must not encourage putting such data in a free-text summary.

### Local internal desk fields

- Request reference, created date, service, contact name/email/optional phone, application type if applicable, high-level summary, status, internal note, and last-updated date.
- These fields are demonstration data only in the local build and are stored in the same browser profile.

## 12. User journeys

### Journey A: Website enquiry

1. Visitor lands on the home page and sees the studio's practical focus.
2. Visitor browses service cards and chooses “Websites & digital presence.”
3. The request form opens in context with that service selected.
4. Visitor enters contact details and a concise goal, reviews the local prototype notice, and submits.
5. Page creates a local reference and displays a confirmation explaining that the request is saved in this browser only.
6. Prototype operator opens the local request desk, reviews the request, and changes “New” to “Triaged.”

### Journey B: Government application guidance

1. Visitor reads the guidance service boundaries and fee/decision explanation.
2. Visitor selects the service and enters only a high-level application type and question.
3. The form reminds the visitor not to include passwords, OTPs, ID numbers, or sensitive documents.
4. Visitor acknowledges the safe-sharing and privacy notices and submits.
5. Confirmation presents a local reference and reiterates that no account access or approval promise is involved.
6. A coordinator can triage the request and, when appropriate, ask the applicant to use official channels and retain control of the application.

### Journey C: Internal prototype triage

1. Coordinator opens “Local request desk” from the footer.
2. Desk lists local requests and offers status filtering.
3. Coordinator reviews the summary and chooses the next lifecycle status; optional notes are internal only.
4. Coordinator can export the local prototype data as JSON for a review exercise.

## 13. Request lifecycle and statuses

```text
New → Triaged → Needs information → Quoted → Accepted → In progress → Completed
    ↘ Declined / Closed       ↘ Declined / Closed             ↘ Closed
```

| Status | Meaning | Client-facing implication |
|---|---|---|
| New | Intake received by the local prototype | Confirmation is visible; no real notification is sent |
| Triaged | A coordinator has reviewed the request | Production workflow would prepare a response |
| Needs information | A safe, relevant clarification is needed | Never request credentials, OTPs, or sensitive documents |
| Quoted | Scope and Taveloop service fee have been explained | Official charges remain separate and are payable to the agency |
| Accepted | Client has agreed to the proposed scope | Work can be scheduled after production terms are in place |
| In progress | Agreed work is underway | Government submission remains user-controlled |
| Completed | Agreed service work is complete | No implication that a government application was approved |
| Declined | Taveloop cannot take on the request | Provide a clear explanation where appropriate |
| Closed | Request is no longer active | Retention/deletion follows the eventual production policy |

The local prototype allows the operator to set any status for demonstration. A production backend should enforce allowed transitions and record who made each change and when.

## 14. Admin operations

### Local prototype capabilities

- Open the local request desk from the footer.
- Review request reference, received time, contact, selected service, summary, and status.
- Filter the list by status.
- Change request status.
- Add/edit a clearly labeled internal note.
- Export request data as JSON.

### Production operations required before public launch

- Staff authentication, authorization, MFA, and role-based access.
- Server-side validation, rate limiting, bot/spam controls, audit log, and safe backups.
- Encrypted transport and encrypted storage appropriate to the data.
- Verified contact and notification delivery, with no sensitive content in email notifications.
- Retention schedule, deletion workflow, data-subject request handling, and incident response.
- Status-transition rules, ownership assignment, and a secure way to record internal notes.
- A documented, reviewed workflow for government application guidance and a clear escalation path when a request requires legal or regulated advice.

## 15. Privacy and security requirements

- Explain data collection at the point of collection in short, plain language.
- Prototype data stays in browser local storage on the device that submitted it. It can be seen by people who can use that browser profile. The site does not send it to Taveloop Labs.
- Do not store or solicit passwords, PINs, one-time codes, recovery codes, identity numbers, bank/card details, or government account access.
- Do not ask clients to upload official documents through the MVP.
- Keep government application type and summary high-level. If sensitive information is submitted accidentally in a future live service, the operational response must follow an approved privacy and deletion policy.
- Separate the quoted Taveloop Labs service fee from official agency charges. Tell users to confirm current official charges with the authority and pay through its official channel.
- State that the relevant authority decides the outcome; Taveloop Labs cannot guarantee approval or processing time.
- Avoid government seals, official-looking portal styling, or claims of endorsement.
- No tracking pixels, third-party analytics, external fonts, or embedded services in the local MVP.
- Production launch is blocked until privacy notice, lawful basis/consent design, retention, controller identity, contact channel, and jurisdiction-specific obligations are confirmed.

## 16. Analytics and measurement

### Local MVP

No analytics events leave the browser. The team can assess the prototype through manual walkthroughs and local request-desk behavior.

### Future production measurement

Subject to privacy review, measure only aggregate funnel events: service-card selection, request-form start, validation error category, submission completion, and FAQ expansion. Do not send free-text content, names, emails, phone numbers, application type, request reference, or internal notes to an analytics provider. Define retention, consent requirements, and opt-out before enabling measurement.

## 17. Acceptance criteria

1. A visitor can navigate all primary sections and all four services on desktop and mobile.
2. Every service CTA selects the matching service in the request form.
3. The request form blocks invalid or incomplete submissions and presents field-level browser validation.
4. Selecting government guidance reveals the application-type field and safe-sharing language; switching away hides that field.
5. The site has no password, OTP, ID-number, file-upload, payment, or government-account fields.
6. The government service copy says the applicant keeps control, official fees are separate, and approval is not guaranteed.
7. A valid submission creates a reference and is visible in the local desk in the same browser.
8. The confirmation clearly says the request is stored locally and has not been sent to the studio.
9. The request desk can filter records, change status, edit an internal note, and export JSON.
10. A request desk status or note change is reflected after a page refresh in the same browser.
11. User-entered text is rendered safely as text in the local desk.
12. The UI supports keyboard focus, labeled controls, reduced motion, and a compact screen layout.
13. The site runs locally using the documented command without a package installation.
14. The reconciliation product is absent from public navigation, service catalogue, form choices, and MVP operations.

## 18. Milestones

| Milestone | Outcome |
|---|---|
| M1 — Product definition | Confirm service mix, boundaries, audiences, and MVP acceptance criteria |
| M2 — Local experience | Implement responsive public website, service catalogue, FAQs, and request flow |
| M3 — Request-desk prototype | Add local status lifecycle, notes, filtering, and export |
| M4 — Review | Walk through mobile, keyboard, service selection, government safety copy, and local-only data behavior |
| M5 — Production planning | Confirm contact, service area, business/legal identity, privacy terms, hosting, notifications, and security controls; record the selected Python/FastAPI API stack in the implementation architecture |

## 19. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Visitors assume the local prototype delivered their request | Repeat local-only notice beside the form, in the confirmation, and in the request desk |
| Sensitive details are entered into free text | Explain safe sharing beside the field, prohibit uploads, limit the field length, and include an explicit acknowledgement |
| Government help is mistaken for official agency representation | Use plain disclaimers, avoid seals/portal imitation, and state the user submits through official channels |
| Studio fee is confused with official charges | Present them as separate amounts and direct users to the authority for current charges |
| Approval outcome or timing is implied | Avoid promises; state decisions and timelines belong to the authority |
| Prototype admin desk is exposed as a production tool | Label it local and unauthenticated; require production auth before any hosted deployment |
| Local browser data is lost or visible to another browser user | Explain local-storage limits and do not use this prototype for real enquiries |
| Service list differs from the missing original blueprint | Treat the four-offer list as an explicit assumption and confirm it before production content is finalized |
| No verified contact details exist | Keep the prototype contact-free beyond the form; add a verified contact method before public launch |

## 20. Open questions

1. Are the four MVP service offers correct, or should any be renamed, combined, or removed based on the original blueprint?
2. Which country/region and specific government application categories are in scope for guidance?
3. What exact level of assistance is allowed: explanation only, checklist review, or user-directed form preparation?
4. What are the business's legal name, contact email/phone, service area, and preferred response hours?
5. What response-time expectation can be stated truthfully?
6. Should the website use a brand story/tagline, and are there approved logo assets or colors?
7. Which hosting/deployment provider, email/CRM, data region, and authenticated admin operating details should be used with the selected Python/FastAPI backend?
8. What privacy contact, retention period, terms, and jurisdiction-specific policy review are required before collecting live requests?
9. What service pricing/quotation format should be published, if any? (This PRD intentionally does not focus on budget.)
10. Which accessibility review level and browser support policy should production release target?

## 21. Release gate

The local prototype is suitable for review and demonstration. It is not suitable for collecting real client requests or hosting publicly until the local-only behavior is replaced with an approved production intake, authenticated admin controls, verified contact/notification delivery, privacy terms, retention and deletion workflows, and reviewed government-assistance procedures.

