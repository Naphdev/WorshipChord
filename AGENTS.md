# AGENTS.md

## Project
- WorshipChord is a vanilla HTML/CSS/JavaScript web app with a Node.js 20+ server, MongoDB, and WebSocket. Main files: `index.html`, `styles.css`, `app.js`, `server.js`; Vercel static build is `scripts/build-vercel.js`.
- Preserve existing product requirements and offline behavior. Keep `.env` secrets out of Git.

## Efficient workflow
- Reuse conversation context and inspect only relevant files/sections. Use targeted `rg` searches and narrow file excerpts; avoid dumping whole large files or repeating checks.
- Follow existing architecture and conventions. Make the smallest complete change; reuse existing helpers and avoid needless dependencies, abstractions, files, and duplicated instructions.
- Consider validation, permissions, offline/sync behavior, and side effects for affected flows. Never trade correctness, security, or maintainability for token savings.
- Plan only for complex changes. After implementation, run relevant targeted checks (and broader checks for shared/critical code), then inspect the final diff for unintended edits. Report only checks actually run; never omit important tests to save tokens.

## Communication
- Keep progress updates and final reports concise and specific. Avoid repeating investigation details or generating unnecessary documentation.
