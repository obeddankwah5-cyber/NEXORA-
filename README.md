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
## Academic Studio activation

The assignment-writing API is implemented at `/api/academic/generate`. It uses an OpenAI-compatible chat-completions request and retrieves scholarly metadata from Crossref before drafting. To activate it in Render, add these environment variables under the service's **Environment** settings:

- `OPENAI_API_KEY` — required, private API key. Never put this in browser code or commit it to GitHub.
- `OPENAI_MODEL` — optional; defaults to `gpt-4.1-mini`.

The API returns a structured draft and source records. It instructs the model to cite only retrieved sources and flag unsupported claims rather than invent references. Students must still review the work and confirm their institution's required citation style.

The hidden Ghana institution-logo matcher currently includes a starter set of 15 institutions. It checks the institution's official website for a logo image and quietly omits the logo when it cannot find one. This is not yet a complete directory of every GTEC-listed university or university college. The current seed list should be expanded and checked against GTEC's live directory as institutions and accreditation status change.

GTEC's official directory: https://www.gtec.edu.gh/download/file/GHANA%20TERTIARY%20EDUCATION%20COMMISSION%20CURRENT%20INSTITUTIONS%20.pdf
