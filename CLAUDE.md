# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run build         # Compile TypeScript to dist/
npm run build:watch   # Watch mode
```

No test runner or linter is configured. The compiled output targets `dist/` as CommonJS ES2020.

## Architecture

This is a TypeScript SDK (`@marioluna555/n8n-sdk`) for interacting with the N8N workflow automation API, published to the GitHub Package Registry.

**Client composition:**

```
N8nClient              ← consumer entry point (src/N8nClient.ts)
└── HttpClient         ← axios wrapper (src/client.ts)
    ├── WorkflowsResource   (src/resources/WorkflowsResource.ts)
    ├── CredentialsResource (src/resources/CredentialsResource.ts)
    └── TagsResource        (src/resources/TagsResource.ts)
```

`N8nClient` accepts a config `{ baseUrl, apiKey, internalSecret? }`, instantiates `HttpClient`, and passes it to each resource class. Resource instances are exposed as public properties (`client.workflows`, `client.credentials`, `client.tags`).

**HttpClient** (`src/client.ts`) wraps axios and:
- Sets base URL to `{baseUrl}/api/v1`
- Sends `X-N8N-API-KEY` and optionally `X-App-Internal-Secret` headers
- Unwraps N8N's `{ data }` response envelope so resource methods return the payload directly
- Catches axios errors, strips sensitive headers, and rethrows as `N8nApiError`

**Error handling** (`src/errors.ts`): `N8nApiError` extends `Error` with `status`, `data`, `method`, and `url` fields. The prototype chain is manually fixed for correct `instanceof` checks.

**Workflow cloning** (`WorkflowsResource.clone`): regenerates all webhook IDs and paths via `crypto.randomUUID()`, removes `callerPolicy` (server-only field) before creation, then optionally assigns tags.

**Public exports** (`src/index.ts`): `N8nClient`, `N8nClientConfig`, `N8nApiError`, and all types from `src/types/`.

## Key conventions

- Resource methods return unwrapped data; the API envelope is consumed in `HttpClient`.
- Default to empty arrays (`[]`) or `null` for missing/empty responses rather than throwing.
- `TagsResource.getByName` returns the first match or `null` — it does a full list and filters client-side.
- Types live in `src/types/` and are re-exported through `src/types/index.ts` then `src/index.ts`.
