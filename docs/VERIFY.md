# Verification

Use the repository's existing pre-push/CI checks; the commands in CLAUDE.md are the source of truth. Keep version consistency, release assets, Rust/core and frontend test coverage intact.

UI redesign acceptance:
- In an isolated browser with mocked Tauri IPC and synthetic process fixtures, check Chinese/English, dark/light, the 960×480 minimum window and keyboard disclosure, Escape, dialog focus on Cancel and the correct process/port counts. Check real compiled UI, not just the mockup.
- Populate confirmed, likely, possible, duplicate, missing-identity and starred rows. Confirm that only eligible rows appear in the reviewed cleanup batch, and simulate disappearance, PID reuse, reclassification, newly starred identity and scan failure between opening and confirming. No signal must be sent if reviewed targets changed; newly discovered rows must never be added.
- Scan failure must mark previous data stale even after dismissing the banner. Refresh restores normal state only on actual success. Test the signal-versus-termination distinction with a mock that retains a process after signal.
- For a native macOS test use an isolated synthetic dev process; do not terminate unrelated processes or override system security. Windows physical QA remains separate from Windows CI.
- Website screenshots must be from actual compiled UI with synthetic data or approved sanitized native screenshots; label example process data and earlier films accurately. The version/download link remains driven by GitHub Releases. Check both languages, mobile sizing and keyboard accessibility.
