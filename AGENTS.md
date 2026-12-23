# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **`MALOJA_FORCE_PASSWORD` is re-applied on every container start**, not just the first —
  that is what makes the stored password survive a restart and a restore. Don't move it into
  an install-only oneshot or guard it on first run.
- **Upload the import file to a directory, not a fixed filename.** Maloja's `import` picks the
  parser from the file's name, so only a directory target, which keeps the uploaded name,
  imports anything but Maloja's own format.
- **Never stage imports in `/data/import`.** Maloja re-imports every file there on each start.
