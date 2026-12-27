# Security and destructive-action boundaries

Portreaper reads local process metadata and can terminate processes. Keep the
existing strict CSP, Tauri capability whitelist, absolute system-tool paths,
per-process identity check and shared whitelist persistence. Never weaken those
boundaries for a UI redesign. See CLAUDE.md for engine invariants and
src/security-config.test.ts for the mechanically tested capability contract.

A batch requires explicit review of all visible targets, followed by a fresh
successful scan. Verify the same PID, creation time, command, ports, whitelist
key and confidence are still eligible before sending any signal. No new
targets may be silently added. Missing identity, reclassified, starred,
duplicate or possible processes are not eligible. The Rust engine independently
checks identity before signaling; the scan revalidation does not eliminate
all operating-system races. Treat scan/termination uncertainty as such.

For validation use isolated synthetic processes or mocked IPC; do not target
unrelated real user processes. Release through the existing signed-updater
asset workflow, no quarantine or Gatekeeper circumvention, no private signing
keys in source or logs. Windows remains CI-only unless physical QA is verified.
