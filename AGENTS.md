# AGENTS.md

Guidance for AI coding agents working in this repository. Follow it together with the existing config files.

## Overview

WordPress plugin that converts the current date to Bikram Sambat and displays it via a block and a widget. PHP 7.4+ under the `DateTodayNepali` namespace (`app/`); block editor UI is React in `src/`, built with `@wordpress/scripts`.

## Setup

Node.js ^24.15.0 || >=26.0.0, pnpm 11, PHP >= 7.4, Composer.

```sh
pnpm install
composer install
```

No environment variables are needed. `node_modules/`, `vendor/`, `build/`, and `deploy/` are gitignored.

## Commands

Run from the repository root.

```sh
pnpm run build      # Build JS/block assets into build/
pnpm run dev        # Build in watch mode
composer run lint   # Lint PHP (parallel-lint + PHPCS)
pnpm run lint:js    # Lint JavaScript
pnpm run format     # Format JS, JSON, Markdown with Prettier
composer run format # Format PHP with PHPCBF
```

No test suite or typechecker is configured.

## Versioning

Bump with `pnpm run version` (`easy-replace-in-files`); never edit version strings by hand.

1. Set `version` in `package.json` (or run `pnpm version <x.y.z> --no-git-tag-version`).
2. `pnpm run version` updates `readme.txt` (`Stable tag`), the plugin header, `DATE_TODAY_NEPALI_VERSION`, and `src/block.json`.
3. Add the changelog entry in `readme.txt` and run `pnpm run pot`.

## Changelog

The changelog is the `== Changelog ==` section of `readme.txt` (no `CHANGELOG.md`), managed by `@nilambar/flatlog` via `.flatlogrc.json` and validated in CI.

```sh
pnpm exec flatlog validate --file readme.txt                    # Validate
pnpm exec flatlog get-release-notes --file readme.txt <version> # Release notes
```

- Headers: `= X.Y.Z - YYYY-MM-DD =`, newest first, ISO dates, numeric versions (no `v`, no leading zeros).
- Bullets: `* ` then `Added:`, `Changed:`, or `Fixed:` and one space, grouped in that order; capitalize the first word. Every release needs at least one.
- Only the title, headers, bullets, and blank lines belong in the section; it ends at the next `== ... ==` heading.

## Conventions

- PHP is PSR-4: `DateTodayNepali\` → `app/`. Group by feature (`Core`, `Admin`, `Blocks`, `Widgets`, `Common`) and register services in `Init::get_services()`; classes with `register()` initialize automatically.
- Import PHP classes, functions, and constants with `use` (no grouped use, no leading backslash, alphabetical).
- PHP 7.4 and WordPress 6.6 compatibility; no newer features without a fallback.
- Text domain: `date-today-nepali`.
- Tabs, UTF-8, LF, final newline (`.editorconfig`); short arrays `[]` in PHP.
- Prettier via `@wordpress/prettier-config` in `package.json`; no Prettier rc. `.prettierignore` skips YAML, lockfiles, minified files, dot-directories, and `build/`, `vendor/`, `node_modules/`, `deploy/`, `dist/`.
- Edit sources only (`src/`, `app/`); never edit generated or ignored folders.

## Quality gate

Run before declaring a task complete; every command MUST exit 0.

```sh
pnpm run format
composer validate
composer run lint
pnpm run lint:js
pnpm exec flatlog validate --file readme.txt
pnpm run build
```
