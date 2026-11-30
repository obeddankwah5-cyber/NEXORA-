# NEXORA

**Create. Transform. Achieve.**

NEXORA is an academic and business productivity workspace for students, professionals and organisations.

## Product areas

- **Academic Studio:** presentation creation, academic documents, note-to-slide workflows and study resources.
- **Business Studio:** invoices, quotations, estimates, receipts, purchase orders, delivery notes and business letters.
- **Template Library:** an extensible template engine designed to grow beyond 2,000 professional presentation styles and 2,000 invoice styles. These are product targets; the starter currently contains sample designs.
- **My Workspace:** planned saved documents, folders, history and downloads.
- **Accounts & Billing:** planned authentication, usage tiers and Paystack integration.
- **Administration:** planned user, template, usage and revenue management.

## Tech stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Lucide icons
- Planned: PostgreSQL, secure object storage and Paystack

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy on Render

Create a **Web Service** connected to this GitHub repository.

- Runtime: Node
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variable: `NODE_VERSION=22`

Never commit payment secret keys. Configure secrets only in Render's environment settings.

## Development roadmap

1. Responsive public website and initial template gallery.
2. Real presentation and invoice editors with PDF/PPTX export.
3. Authentication, PostgreSQL persistence and file storage.
4. Academic document generation and OCR.
5. Paystack payments, plans and usage metering.
6. Admin tools, security hardening, accessibility and production testing.

**Current status:** frontend foundation only. Login, AI generation, document export, database persistence and payments are not yet connected.