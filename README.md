# AI-Powered Request Intake System

> Full Stack Intern Assessment — Qenix Labs  
> Built with Next.js 14 · NestJS · MongoDB · OpenRouter AI

---

## Overview

A production-grade request intake system where users submit support requests and the backend automatically enriches each submission using AI — classifying by category, generating a one-line summary, and assigning urgency — all without blocking the API response.

---

## Features

- **Submit Form** — React Hook Form with field validation, spinner state, and success confirmation
- **AI Enrichment** — Every request is automatically classified by category, urgency, and summary via OpenRouter
- **Async Processing** — POST responds 201 immediately; AI runs fire-and-forget in background
- **Dashboard** — Cards showing name, email, category badge, urgency indicator, summary, date
- **Auto Polling** — Dashboard auto-refreshes every 4 seconds if any cards are still processing
- **Category Filtering** — Filter by All / Billing / Support / Feedback / General via real API calls
- **URL-Reflected Filters** — Active filter reflected in URL so pages are shareable and refreshable
- **Skeleton Loading** — Shimmer placeholders while data loads (not a plain spinner)
- **Empty State** — Friendly message when no requests exist
- **Error State** — User-friendly error with a Retry button

---

## Tech Stack

| Layer       | Technology                                          |
| ----------- | --------------------------------------------------- |
| Frontend    | Next.js 14 (App Router, Server Components)          |
| Backend     | NestJS (Modular — RequestsModule + AiModule)        |
| Database    | MongoDB + Mongoose                                  |
| AI Provider | OpenRouter (meta-llama/llama-3.3-70b-instruct:free) |

---

## Architecture

```
root/
  client/          ← Next.js 14 App Router
  server/          ← NestJS REST API
  README.md
```

**Request Flow:**

```
User submits form
  → POST /requests
  → Save to MongoDB immediately
  → Respond 201
  → setImmediate() triggers AiService async
  → AiService calls OpenRouter
  → Parses JSON response
  → Updates MongoDB record
  → Dashboard auto-polls until enriched
```

**Module Separation:**

- `RequestsModule` — handles routing, DTO validation, DB operations
- `AiModule` — isolated service, only knows about OpenRouter, returns structured data

---

## Folder Structure

```
root/
  client/
    app/
      submit/
        page.tsx
      dashboard/
        page.tsx
        loading.tsx
        error.tsx
    components/
      RequestCard.tsx
      CategoryFilter.tsx
      AutoRefresh.tsx
    lib/
      api.ts
    .env.local
    .env.local.example

  server/
    src/
      requests/
        requests.module.ts
        requests.controller.ts
        requests.service.ts
        dto/
          create-request.dto.ts
        schemas/
          request.schema.ts
      ai/
        ai.module.ts
        ai.service.ts
      app.module.ts
      main.ts
    .env
    .env.example

  README.md
```

---

## Environment Variables

### `server/.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
```

### `client/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Running Locally

### Prerequisites

- Node.js 18+
- MongoDB Atlas account → [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
- OpenRouter API key (free) → [openrouter.ai/keys](https://openrouter.ai/keys)

### 1. Clone the repo

```bash
git clone https://github.com/your-username/ai-request-intake.git
cd ai-request-intake
```

### 2. Setup & run the backend

```bash
cd server
cp .env.example .env
# Fill in MONGO_URI and OPENROUTER_API_KEY in .env
npm install
npm run start:dev
```

> Server runs at `http://localhost:5000`

### 3. Setup & run the frontend

```bash
cd client
cp .env.local.example .env.local
npm install
npm run dev
```

> Frontend runs at `http://localhost:3000`

---

## API Reference

| Method | Endpoint    | Behaviour                                              |
| ------ | ----------- | ------------------------------------------------------ |
| `POST` | `/requests` | Save request instantly → trigger AI async → return 201 |
| `GET`  | `/requests` | Paginated list — accepts `?page=1&category=billing`    |

---

## AI System Prompt

```
You are a support triage assistant. Given a user support request, respond
ONLY with a valid JSON object. Do not include any explanation, markdown,
or code blocks.

The JSON must match this exact shape:
{
  "category": "billing" | "support" | "feedback" | "general",
  "summary": "<one sentence summary of the request under 100 characters>",
  "urgency": "low" | "medium" | "high"
}

Rules:
- category must be exactly one of: billing, support, feedback, general
- urgency must be exactly one of: low, medium, high
- summary must be a single clear sentence about the issue only, do not include name or email
- Return nothing except the JSON object
```

---

## Data Model

```ts
{
  name: String; // required
  email: String; // required
  message: String; // required
  category: String; // null until AI enriches — billing | support | feedback | general
  summary: String; // null until AI enriches
  urgency: String; // null until AI enriches — low | medium | high
  createdAt: Date; // auto
  updatedAt: Date; // auto
}
```

---

## Design Decisions

**Why two NestJS modules?**  
`RequestsModule` owns HTTP routing and DB logic. `AiModule` is completely isolated — it only knows about OpenRouter. Swapping the AI provider requires zero changes to request handling code.

**Why `setImmediate()` for async AI?**  
The user should never wait for AI. Saving to DB and responding 201 takes ~50ms. AI enrichment takes 2–5 seconds. Blocking the response would make the form feel broken.

**Why Server Components for the dashboard?**  
Filtering is URL-driven so Server Components are a natural fit — no client state needed, and the URL is shareable and refreshable out of the box.

**Why auto-polling instead of WebSockets?**  
Polling via `router.refresh()` is simple, framework-native, and sufficient for this use case. It runs every 4 seconds and stops automatically once all records are enriched or after 30 seconds.

---

## Known Limitations

- OpenRouter free tier allows 50 requests/day. If the limit is hit, records save with `null` AI fields and show "Processing..." on the dashboard — handled gracefully.
- Auto-polling stops after 30 seconds. A manual refresh will show updated data if AI takes longer.
- No authentication — outside scope of this assessment.

---

## Pages

| Route        | Description                 |
| ------------ | --------------------------- |
| `/`          | Home with nav links         |
| `/submit`    | Request submission form     |
| `/dashboard` | All requests with filtering |
