# PRD: Mindmap From Documents v1

## Summary
Build a responsive web app that lets a user upload one document, extract its text, generate a grounded mindmap with a single LLM call, edit the result on a canvas, and export it as PNG or JSON in the same session.

The product is optimized for speed, clarity, and trust. v1 is desktop-first for map editing, mobile-safe for upload/view/basic edits, uses no auth or persistence, and supports `.pdf` (text-based only), `.docx`, `.txt`, and `.md` up to `10 MB`.

## Product Definition
**Primary user**
Students, researchers, and knowledge workers who want a fast visual summary of one document.

**Success criteria**
- User gets a usable first mindmap from a normal document in under `20s`.
- The map is readable without manual cleanup: one root, `4-8` main branches, max depth `3`.
- Users can trust the output because each non-trivial node can show a source excerpt.
- Users can make lightweight edits and leave with an export even without an account.

**v1 constraints**
- One file per generation request.
- No OCR, no scanned PDFs, no multi-document merge.
- No saved projects, collaboration, or version history.
- No free-form graph; output is a strict tree mindmap.

## Tech Stack
**Application**
- `Next.js 15` with App Router and `TypeScript`
- `React 19`
- `Tailwind CSS v4` with CSS variables for design tokens
- `shadcn/ui` as the base component system, themed to match the product tokens
- `React Flow` for mindmap rendering, pan/zoom, and node interactions
- `Zod` for API and model validation
- `OpenAI Responses API` with structured JSON output for mindmap generation
- `mammoth` for `.docx` text extraction
- `pdf-parse` for text-based `.pdf` extraction
- Native `File`/text parsing for `.txt` and `.md`
- `html-to-image` or equivalent client-side capture for PNG export

**Runtime and deployment**
- Next.js route handler on `Node.js` runtime
- Deploy on `Vercel`
- No database in v1
- Files processed in-request and discarded after response
- AI API key stored server-side only

## UI/UX Flow
**1. Landing / Upload**
- Single-page entry with a focused upload panel, supported file types, size cap, and a short "what you'll get" preview.
- User can drag-and-drop or browse.
- Validation happens before submit and explains exactly why a file is rejected.

**2. Processing**
- Full-page processing state with three visible stages: `Extracting text`, `Building structure`, `Rendering map`.
- Show file name and an estimated wait band such as "usually under 20 seconds".
- Allow cancel/reset back to upload state.

**3. Workspace**
- Three-column desktop layout:
  - Left sidebar: document info, generation metadata, node outline.
  - Center canvas: editable mindmap.
  - Right inspector: selected node label, summary, source excerpts, quick actions.
- Mobile/tablet layout:
  - Top bar + full-width canvas.
  - Sidebar and inspector collapse into bottom sheets/drawers.
- Core interactions:
  - Zoom, pan, fit-to-view
  - Select node
  - Rename node inline or in inspector
  - Add child node
  - Delete node except root
  - Collapse/expand branch
  - Reset to original generated version

**4. Export / Exit**
- Export current canvas as `PNG`
- Export current map model as `JSON`
- No autosave prompt; session ends when page is closed or refreshed

**Key UX principles**
- Keep the upload experience low-friction and obvious.
- Make provenance visible: selected node always shows supporting excerpt when available.
- Avoid clutter: default-collapsed deeper branches on dense maps.
- Use motion only for state transitions, branch expansion, and panel reveals.

## Design Tokens
**Visual direction**
Utility-first minimal: high-clarity, document-centric, restrained, and professional.

**Typography**
| Token | Value |
|---|---|
| `font.display` | `IBM Plex Sans` 600 |
| `font.body` | `IBM Plex Sans` 400/500 |
| `font.mono` | `IBM Plex Mono` 400 |
| `text.xs/sm/md/lg/xl/2xl` | `12 / 14 / 16 / 18 / 24 / 32` px |
| `line.body` | `1.5` |
| `line.tight` | `1.2` |

**Color**
| Token | Value |
|---|---|
| `color.bg` | `#F6F4EE` |
| `color.surface` | `#FFFDF8` |
| `color.surfaceAlt` | `#ECE7DB` |
| `color.text` | `#1E2430` |
| `color.textMuted` | `#5C6675` |
| `color.border` | `#D7D0C3` |
| `color.primary` | `#1F5EFF` |
| `color.primarySoft` | `#E6EEFF` |
| `color.success` | `#1D7A46` |
| `color.warning` | `#A56A00` |
| `color.error` | `#B42318` |
| `color.canvasRoot` | `#1E2430` |
| `color.canvasBranch` | `#FFFFFF` |
| `color.canvasSelected` | `#1F5EFF` |

**Spacing, radius, shadow**
| Token | Value |
|---|---|
| `space.1-8` | `4, 8, 12, 16, 24, 32, 40, 48` px scale |
| `radius.sm/md/lg/xl` | `8 / 12 / 16 / 24` px |
| `shadow.sm` | `0 1px 2px rgba(30,36,48,.08)` |
| `shadow.md` | `0 8px 24px rgba(30,36,48,.10)` |
| `shadow.focus` | `0 0 0 3px rgba(31,94,255,.18)` |

**Motion**
| Token | Value |
|---|---|
| `duration.fast` | `120ms` |
| `duration.base` | `180ms` |
| `duration.slow` | `260ms` |
| `easing.standard` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |

**Responsive breakpoints**
| Token | Value |
|---|---|
| `bp.sm` | `640px` |
| `bp.md` | `768px` |
| `bp.lg` | `1024px` |
| `bp.xl` | `1280px` |

## Features and Definition of Done
| Feature | Scope | DoD |
|---|---|---|
| File upload and validation | Accept one `.pdf`, `.docx`, `.txt`, or `.md`; enforce `10 MB` cap; show validation errors before submit | Valid file types pass; unsupported types and oversize files are blocked with clear copy; drag/drop and click upload both work on desktop and mobile |
| Text extraction and normalization | Convert file into normalized text sections and title; reject unreadable files | `.txt/.md/.docx` extract successfully from representative samples; text-based PDFs extract with acceptable quality; empty or unreadable docs return actionable error state |
| AI mindmap generation | Single server-side LLM call returns strict tree JSON with excerpts | Output always validates against schema or fails safely; root and branch count limits are enforced; non-trivial nodes contain summary or excerpt grounding |
| Mindmap rendering | Convert tree to canvas nodes/edges and fit view | Map opens centered; pan/zoom works smoothly; depth `3` max is respected visually; dense maps remain readable on `lg` screens |
| Node editing | Rename, add child, delete node, collapse/expand branch, reset to generated version | All edits apply instantly in client state; root cannot be deleted; reset restores original generated map without re-calling the API |
| Inspector and provenance | Show node summary and source excerpt for selected node | Selecting a node updates inspector within one interaction; excerpt area handles missing excerpts gracefully; long text is truncated with expand affordance |
| Export | Download current map as PNG and JSON | Exported PNG matches current visible layout at acceptable quality; JSON round-trips to the app model; export actions work without server persistence |
| Loading and error states | Communicate progress and failure clearly | Processing states are visible and stable; API/network/extraction/model errors each map to specific user-facing messages; reset path always returns user to upload state |

## Public Interfaces and Types
**Route**
- `POST /api/mindmap/generate`
- Request: `multipart/form-data` with `file`
- Response `200`:
```ts
type MindmapDocument = {
  title: string;
  sourceFileName: string;
  sourceFileType: "pdf" | "docx" | "txt" | "md";
  createdAt: string;
  root: MindmapNode;
};

type MindmapNode = {
  id: string;
  label: string;
  summary?: string;
  children: MindmapNode[];
  sourceSpans?: {
    sectionTitle?: string;
    excerpt: string;
  }[];
};
```

**Client state**
- `status: "idle" | "validating" | "extracting" | "generating" | "ready" | "error"`
- `originalMap: MindmapDocument | null`
- `workingMap: MindmapDocument | null`
- `selectedNodeId: string | null`
- `error: { code: string; message: string } | null`

**Generation guardrails**
- Max root children: `8`
- Max depth: `3`
- Node label target length: `<= 60` chars
- Child count per branch target: `<= 5`
- Generation language follows source document language where possible

## Data Flow
1. Client validates file extension, MIME, and size.
2. Client uploads file to `POST /api/mindmap/generate`.
3. Server identifies file type and extracts text.
4. Server normalizes text into title plus sections.
5. Server sends normalized payload to the LLM with structured schema and branch/depth constraints.
6. Server validates and trims the response, then returns `MindmapDocument`.
7. Client maps the tree into React Flow nodes/edges and stores both original and working versions.
8. User edits the working version locally and can export it without further server calls.

## Test Plan
**Unit**
- File validation for allowed types and size cap
- Extractor tests for `.txt`, `.md`, `.docx`, and text-based `.pdf`
- Schema validation and post-processing limits for branch count and depth
- Tree-to-canvas conversion and node edit reducers

**Integration**
- `POST /api/mindmap/generate` success path per file type
- Structured-output validation failure returns safe error
- Empty/unreadable document returns extraction error
- Large but valid input still returns bounded map shape

**E2E**
- Upload valid file, generate map, rename node, add child, export JSON
- Upload unsupported file and confirm rejection before network call
- Generate on desktop and confirm sidebar/canvas/inspector layout
- Generate on mobile viewport and confirm upload, canvas view, and basic rename flow
- Trigger API failure and confirm error state plus reset path

## Assumptions and Defaults
- v1 is English-first in UI copy, but document parsing accepts UTF-8 text in any language.
- Mobile is supported for upload, viewing, zoom/pan, and basic edits; desktop is the primary authoring experience.
- No analytics, billing, collaboration, or persistence are included in v1.
- Text-based PDFs only; if extracted text is too sparse, the app explicitly tells the user the PDF may be scanned and unsupported.
- The app uses a single server-managed AI provider and does not support user-supplied API keys in v1.
