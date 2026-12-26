# Architecture and contribution guide

## Request and rendering flow

`src/main.jsx` mounts React and global styles. `src/App.jsx` owns route
definitions and lazy page boundaries. `AppErrorBoundary` catches render-time
failures and presents a recovery message. The site shell is composed from the
shared header, intro, and footer components.

## Where code belongs

- `components/`: UI used by more than one route or the site shell.
- `features/<feature>/`: route UI, feature data, and feature-only styles.
- `data/`: shared static data such as navigation.
- `config/`: public environment settings, read through `env.js`.
- `services/api/`: transport code and API errors.
- `i18n/`: language state and translation resources.

Keep JSX focused on rendering and event wiring. Move calculations and request
mapping into feature utilities or services when they become shared or make a
component difficult to read. Use named exports for shared utilities and
PascalCase for React components; use camelCase for functions, values, and
files that export data or utilities.

## State and errors

Language is app-wide and belongs in `LanguageProvider`. Filters, selections,
and calculator controls belong to their feature until another route needs the
same state. Avoid adding a state library until there is a real cross-feature
state requirement.

Use `apiRequest` for HTTP calls. It returns parsed response data and throws
`ApiError` with status and response data for failed requests. Components should
catch request errors where they can show a useful retry or validation message.
The app error boundary handles unexpected render errors; it does not replace
request-level handling.

## Environment settings

Only `VITE_*` values are exposed to browser code. Add new public settings to
`.env.example` and `src/config/env.js`; keep deployment values in local or
deployment environment files. Never put secrets in a Vite variable.

## API growth

Keep shared transport in `services/api/client.js`. Add resource modules such
as `services/api/branches.js` when a backend exists, with functions like
`getBranches({ signal })` that call `apiRequest("branches", { signal })`.
Feature components should depend on resource functions rather than building
URLs or parsing `fetch` responses themselves. The current site has no
configured backend, so published content remains local static data.
