# DESIGN.md

Design system for the Portreaper app UI (`src/App.css` + `src/App.tsx` + `src/components/`).
Row / detail-panel markup that consumes these class names lives in
`src/components/ProcessRow.tsx` and `src/components/ProcessDetail.tsx`.
Register: product. Color strategy: **Restrained** (neutral graphite/paper, small semantic accents).

## Theme

Dark-first, light available (设置 › 外观). The anchoring scene is unchanged:
a developer at night, dark IDE and terminal filling the screen, opens the tray
window for under 15 seconds to find and kill a port squatter — the palette is
therefore designed dark and the light theme mirrors it token for token.
Mechanism: `src/settings.ts` stamps `data-theme="dark"|"light"` on `<html>`
(the "system" setting resolves `prefers-color-scheme`); **bare `:root` IS the
dark theme** (also the pre-JS first frame), and `:root[data-theme="light"]`
overrides every token + `color-scheme`. Deliberately NOT a
`prefers-color-scheme` media query: the explicit dark/light settings must be
able to override the OS. Native window chrome follows via the
`set_window_theme` command (`AppHandle::set_theme`). The appearance default is
**dark**, not system — the light theme was added later, and upgrade users must
not get reskinned until they opt in.

## Color

Neutral graphite and paper: dark window #1E2024, elevated surface #26282D,
text #ECEDEF, secondary #BDC0C7; light window #F3F3F4, content #FFFFFF,
text #202124, secondary #53575F. Green is reserved for focus, star and
all-clear; muted red is confirmed/destructive; amber is likely/warning;
possible remains neutral. Do not tint entire rows or use gradients as
decoration. All tokens carry matched sRGB and OKLCH declarations for older
WKWebView. Explicit light/dark/system controls remain unchanged.

## Typography

System stack (`-apple-system, "Segoe UI", "PingFang SC", …`), one family.
Base 13px. Mono (`ui-monospace, SF Mono, Consolas`) for ports, PIDs, paths,
commands. Scale: 11 / 12 / 13 / 15. Weight contrast over size contrast:
600 for names and verdicts, 400 elsewhere. Tabular numerals on all numbers.

## Layout

- Single-row toolbar (brand · search · segmented filter with counts · refresh · sweep ·
  language). Inset native-tool surface with thin boundaries; no simulated system chrome. No pill rows.
- Verdict-grouped list, not a uniform table: "suspects" section first (red
  section label), then manual review and healthy listeners. With zero suspects after a successful scan, a one-line all-clear note replaces the section. A failed scan marks previous data stale independently of the dismissible error.
- Rows are two-line flex rows (~44px): disclosure button · main column
  (line 1: name + sub + PID + port links; line 2: plain-language description /
  verdict story) · coarse uptime · actions. Ellipsis truncation relies on the
  `min-width: 0` chain through `.row-main` and `.row-title`.
- The disclosure caret is a real `<button>` (keyboard path, `aria-expanded` +
  `aria-controls`); the row itself is a mouse-only click enhancement with no
  ARIA role — never nest buttons inside a `role="button"` container.
- Click a row to expand an inline detail panel: full command, exe path, all
  ports, PID/parent, launcher chain, resources, and every classification
  reason with its full explanation as readable text (not tooltips).
- Footer status bar: current scan counts, rescan interval or explicit last-scan-failed state.

## Components

- **Story cell**: tier dot + verdict + one plain-language primary reason
  ("确认僵尸 · 启动它的终端已关闭"). Healthy rows show provenance ("Terminal
  启动" / "launchd 托管").
- **Actions**: persistent at lower emphasis on healthy rows; strong emphasis on focus/hover and eligible candidates.
  macOS = Kill (SIGTERM) + 强杀 (SIGKILL); Windows = single 终止. Star toggles
  whitelist everywhere.
- **Modals**: only for kill confirmation (destructive). 150–200ms ease-out,
  gated by `prefers-reduced-motion`. `role="dialog"` + focus trapped inside;
  initial focus always lands on Cancel (Enter must never kill by default).
- **Empty states** teach: "no listeners" vs "no matches" vs all-clear.

## Bans (enforced)

No side-stripe row accents, no gradient buttons/text, no category badge
rainbow, no glow/drop-shadow decoration, no hero metrics, no spinners inside
content (the 2s poll re-renders silently).
