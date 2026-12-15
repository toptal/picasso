# @toptal/picasso-rich-text-editor

## 102.0.6

### Patch Changes

- [#5174](https://github.com/toptal/picasso/pull/5174) [`b7638d1`](https://github.com/toptal/picasso/commit/b7638d1e678685d180562b55c7a3af40aafc06b4) Thanks [@azebich](https://github.com/azebich)!

### RichText

- fix lost classes and a crash on inline styles in React 19 production builds

## 102.0.5

### Patch Changes

- Updated dependencies [[`a1f6c3c`](https://github.com/toptal/picasso/commit/a1f6c3cd191ac7da90887b86d85966ef2da42351)]:
  - @toptal/picasso-icons@102.1.0
  - @toptal/picasso-button@102.0.3
  - @toptal/picasso-file-input@102.0.5
  - @toptal/picasso-form@102.0.3
  - @toptal/picasso-input@102.0.3
  - @toptal/picasso-input-adornment@102.0.2
  - @toptal/picasso-list@102.0.2
  - @toptal/picasso-modal@102.0.3
  - @toptal/picasso-outlined-input@102.0.3
  - @toptal/picasso-select@102.0.3
  - @toptal/picasso-checkbox@102.0.2

## 102.0.4

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-file-input@102.0.4

## 102.0.3

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-file-input@102.0.3

## 102.0.2

### Patch Changes

- Updated dependencies [[`43d0136`](https://github.com/toptal/picasso/commit/43d0136fe00987634936ec0b5620d48df202acf0)]:
  - @toptal/picasso-button@102.0.2
  - @toptal/picasso-file-input@102.0.2
  - @toptal/picasso-modal@102.0.2
  - @toptal/picasso-outlined-input@102.0.2
  - @toptal/picasso-form@102.0.2
  - @toptal/picasso-input@102.0.2
  - @toptal/picasso-select@102.0.2

## 102.0.1

### Patch Changes

- [#5145](https://github.com/toptal/picasso/pull/5145) [`5ec5afe`](https://github.com/toptal/picasso/commit/5ec5afe7d2e89dc02913ade111831687e74878fb) Thanks [@azebich](https://github.com/azebich)!

### RichTextEditor

- size the focus ring in rem; it looks the same
- Updated dependencies [[`5ec5afe`](https://github.com/toptal/picasso/commit/5ec5afe7d2e89dc02913ade111831687e74878fb), [`5ec5afe`](https://github.com/toptal/picasso/commit/5ec5afe7d2e89dc02913ade111831687e74878fb), [`5ec5afe`](https://github.com/toptal/picasso/commit/5ec5afe7d2e89dc02913ade111831687e74878fb), [`5ec5afe`](https://github.com/toptal/picasso/commit/5ec5afe7d2e89dc02913ade111831687e74878fb), [`5ec5afe`](https://github.com/toptal/picasso/commit/5ec5afe7d2e89dc02913ade111831687e74878fb)]:
  - @toptal/picasso-button@102.0.1
  - @toptal/picasso-checkbox@102.0.1
  - @toptal/picasso-link@102.0.1
  - @toptal/picasso-outlined-input@102.0.1
  - @toptal/picasso-shared@102.1.0
  - @toptal/picasso-form@102.0.1
  - @toptal/picasso-file-input@102.0.1
  - @toptal/picasso-modal@102.0.1
  - @toptal/picasso-select@102.0.1
  - @toptal/picasso-input@102.0.1
  - @toptal/picasso-input-adornment@102.0.1
  - @toptal/picasso-list@102.0.1
  - @toptal/picasso-utils@102.0.1
  - @toptal/picasso-container@102.0.1
  - @toptal/picasso-typography@102.0.1
  - @toptal/picasso-tailwind-merge@102.0.0
  - @toptal/picasso-icons@102.0.1
  - @toptal/picasso-image@102.0.1

## 102.0.0

### Major Changes

- [#5070](https://github.com/toptal/picasso/pull/5070) [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53) Thanks [@azebich](https://github.com/azebich)!

### All packages

- ship every package as `102.0.0` for the React 19 release; later releases version packages separately again. Packages on `100.x` skip `101`, which Calendar, DatePicker and Switch already shipped
- the re-baseline itself changes no API or behavior. See each changelog and the [React 19 migration guide](https://github.com/toptal/picasso/blob/master/docs/migration-to-react-19.md)

### Minor Changes

- [#5070](https://github.com/toptal/picasso/pull/5070) [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53) Thanks [@azebich](https://github.com/azebich)!

### All packages

- allow React 19: the `react` and `react-dom` peer ranges become `^17.0.0 || ^18.0.0 || ^19.0.0`, now that the test suites run on React 19 too. The next major stays opted out until it is validated the same way. See the [React 19 migration guide](https://github.com/toptal/picasso/blob/master/docs/migration-to-react-19.md)
- the sources type-check against `@types/react` 17, 18 and 19, including `useRef(null)` refs and the `content` and `children` props of Accordion, Dropdown, Table.ExpandableRow and Tooltip
- the published declarations compile against `@types/react` 18 and 19 with `skipLibCheck: false`: components and hooks declare a `React.ReactElement` return type instead of the global `JSX.Element`, the favicon icons are typed `string`, and the Tailwind presets no longer name Tailwind 3's `CustomThemeConfig`. `react-final-form` still reports errors in its own declarations, and on 19 `react-dropzone` does too

### Patch Changes

- [#5070](https://github.com/toptal/picasso/pull/5070) [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53) Thanks [@azebich](https://github.com/azebich)!

### RichTextEditor

- drop `@emoji-mart/react`, unpublished since January 2023 and with a peer range that excludes React 19, for a local wrapper over `emoji-mart`
- push only changed props into the emoji picker, so its grid no longer rebuilds on every editor re-render
- load emoji-mart and its dataset (about 100 KB gzipped) on the first picker open instead of with every editor; if loading fails, the picker stays empty and the editor keeps working
- make the `/eager` entry load the editor and emoji-mart up front; it loaded them lazily like the main entry
- keep the emoji picker open on a click between emojis, and stop calling `onBlur` and `onFocus` on clicks on non-focusable parts of the editor
- stop leaking a `keyup` listener on `document.body` each time the picker opens
- Updated dependencies [[`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53), [`2394ce1`](https://github.com/toptal/picasso/commit/2394ce152aa7df810f1eddcb0e9170e6d285fe53)]:
  - @toptal/picasso-button@102.0.0
  - @toptal/picasso-input-adornment@102.0.0
  - @toptal/picasso-shared@102.0.0
  - @toptal/picasso-checkbox@102.0.0
  - @toptal/picasso-container@102.0.0
  - @toptal/picasso-file-input@102.0.0
  - @toptal/picasso-form@102.0.0
  - @toptal/picasso-icons@102.0.0
  - @toptal/picasso-image@102.0.0
  - @toptal/picasso-input@102.0.0
  - @toptal/picasso-link@102.0.0
  - @toptal/picasso-list@102.0.0
  - @toptal/picasso-modal@102.0.0
  - @toptal/picasso-outlined-input@102.0.0
  - @toptal/picasso-select@102.0.0
  - @toptal/picasso-tailwind@102.0.0
  - @toptal/picasso-tailwind-merge@102.0.0
  - @toptal/picasso-typography@102.0.0
  - @toptal/picasso-utils@102.0.0

## 100.1.2

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-file-input@100.0.6

## 100.1.1

### Patch Changes

- Updated dependencies [[`dfb88c6`](https://github.com/toptal/picasso/commit/dfb88c6701eb7d0af8094583cd712b8af289fbdf)]:
  - @toptal/picasso-link@100.0.2
  - @toptal/picasso-button@100.0.3
  - @toptal/picasso-file-input@100.0.5
  - @toptal/picasso-modal@100.1.5
  - @toptal/picasso-outlined-input@100.1.1
  - @toptal/picasso-select@100.0.5
  - @toptal/picasso-form@100.0.3
  - @toptal/picasso-input@100.0.4

## 100.1.0

### Minor Changes

- [#5132](https://github.com/toptal/picasso/pull/5132) [`664c567`](https://github.com/toptal/picasso/commit/664c567cf71b6de0b68417cbc1ce3a7298ed7ed0) Thanks [@mikhail-pospelov-toptal](https://github.com/mikhail-pospelov-toptal)!

### RichTextEditor

- replace the browser prompt of `LinkPlugin` with a dialog to set the link text, the URL and whether the link opens in a new tab. "Open in new tab" is unchecked by default, so links keep opening in the same tab; checked, a link gets `target="_blank"` and `rel="noopener noreferrer"`
- add `defaultTarget` prop to `LinkPlugin`; `'_blank'` checks "Open in new tab" for new links. Its props type is exported as `LinkPluginProps`
- give every link that opens in a new tab `rel="noopener noreferrer"` in the editor output, including links that came in from HTML
- clicking the link button on an existing link now opens the dialog to edit or remove it, instead of removing it right away
- keep `target` and `rel` on links when converting HTML to the editor value
- keep the editor focused while the link dialog is open, and return focus to it when the dialog closes. `onBlur` no longer fires when focus moves into the dialog, and `onFocus` no longer fires again when focus comes back from the toolbar or a dialog

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-file-input@100.0.4

## 100.0.10

### Patch Changes

- Updated dependencies [[`a8504e9`](https://github.com/toptal/picasso/commit/a8504e92704dd1d793dcf496a122e9f1b89c18a6)]:
  - @toptal/picasso-select@100.0.4
  - @toptal/picasso-outlined-input@100.1.0
  - @toptal/picasso-input@100.0.3

## 100.0.9

### Patch Changes

- Updated dependencies [[`b0758b8`](https://github.com/toptal/picasso/commit/b0758b8dc648046ca9fea0d6a6db7d6b70e57ffd)]:
  - @toptal/picasso-modal@100.1.4

## 100.0.8

### Patch Changes

- Updated dependencies [[`192e04f`](https://github.com/toptal/picasso/commit/192e04f1626f8a02bf33f8ecbf93317a5f08ce22)]:
  - @toptal/picasso-modal@100.1.3

## 100.0.7

### Patch Changes

- [#5106](https://github.com/toptal/picasso/pull/5106) [`88194e3`](https://github.com/toptal/picasso/commit/88194e31b51e480bf747ef43f891331fcc532b81) Thanks [@vedrani](https://github.com/vedrani)!

### RichTextEditor

- fix the emoji picker ignoring every emoji click: the open picker kept `pointer-events: none`, so clicks fell through to the editor underneath and only closed the picker. Its hidden-state classes are now dropped while it is open, and picking an emoji inserts it again. Regression from the Tailwind migration in `v100`

## 100.0.6

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-select@100.0.3

## 100.0.5

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@100.0.2
  - @toptal/picasso-container@100.0.1
  - @toptal/picasso-file-input@100.0.3
  - @toptal/picasso-form@100.0.2
  - @toptal/picasso-input@100.0.2
  - @toptal/picasso-input-adornment@100.0.1
  - @toptal/picasso-link@100.0.1
  - @toptal/picasso-list@100.0.1
  - @toptal/picasso-modal@100.1.2
  - @toptal/picasso-select@100.0.2
  - @toptal/picasso-typography@100.0.1
  - @toptal/picasso-utils@100.0.1
  - @toptal/picasso-tailwind-merge@100.0.0
  - @toptal/picasso-icons@100.0.1
  - @toptal/picasso-shared@100.1.0

## 100.0.4

### Patch Changes

- Updated dependencies [[`a726b1c`](https://github.com/toptal/picasso/commit/a726b1ce44b902507fa03b97b897475b0d19311d)]:
  - @toptal/picasso-shared@100.1.0
  - @toptal/picasso-button@100.0.2
  - @toptal/picasso-file-input@100.0.2
  - @toptal/picasso-form@100.0.2
  - @toptal/picasso-input@100.0.2
  - @toptal/picasso-input-adornment@100.0.1
  - @toptal/picasso-list@100.0.1
  - @toptal/picasso-modal@100.1.2
  - @toptal/picasso-outlined-input@100.0.2
  - @toptal/picasso-select@100.0.2
  - @toptal/picasso-utils@100.0.1
  - @toptal/picasso-container@100.0.1
  - @toptal/picasso-link@100.0.1
  - @toptal/picasso-typography@100.0.1
  - @toptal/picasso-tailwind-merge@100.0.0
  - @toptal/picasso-icons@100.0.1
  - @toptal/picasso-image@100.0.1

## 100.0.3

### Patch Changes

- Updated dependencies [[`137d1da`](https://github.com/toptal/picasso/commit/137d1dac9eb94e28d132779b0f797d7c9115d83f)]:
  - @toptal/picasso-modal@100.1.1

## 100.0.2

### Patch Changes

- Updated dependencies [[`9666282`](https://github.com/toptal/picasso/commit/96662826eef4ec4c299e6fc9315806929bc64b95)]:
  - @toptal/picasso-modal@100.1.0

## 100.0.1

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-select@100.0.1
  - @toptal/picasso-button@100.0.1
  - @toptal/picasso-file-input@100.0.1
  - @toptal/picasso-modal@100.0.1
  - @toptal/picasso-outlined-input@100.0.1
  - @toptal/picasso-form@100.0.1
  - @toptal/picasso-input@100.0.1

## 100.0.0

### Major Changes

- [#5059](https://github.com/toptal/picasso/pull/5059) [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5) Thanks [@vedrani](https://github.com/vedrani)!

### RichTextEditor

- re-implement styling on Tailwind; remove the `@material-ui/core` dependency (JSS `makeStyles`/`createStyles` → static Tailwind class maps and arbitrary variants). Public component API is unchanged and behavioral parity is the goal.
- **breaking**: editor content is no longer styled through MUI/JSS-generated class names (`makeStyles` `name:`-prefixed classes such as `LexicalEditor-editorContainer-*`, `PicassoCode-*`, etc.). Consumers that targeted those generated class names from their own stylesheets must migrate to the Tailwind-based markup.
- remove `@material-ui/core` from `peerDependencies` and `devDependencies`.

- [#5059](https://github.com/toptal/picasso/pull/5059) [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5) Thanks [@vedrani](https://github.com/vedrani)!
  Raise the `react` and `react-dom` peer-dependency floor to React 17.

  - raise the `react` and `react-dom` peer-dependency floor from `>=16.12.0` to `>=17.0.0` across all Picasso packages — **React 16 is no longer supported**. Picasso components now depend on `@base-ui/react`, which requires React 17+ (`^17 || ^18 || ^19`), so React 16 could no longer be honored in practice.
  - this is a peer-range change only — no runtime or API changes. Existing upper bounds are untouched: packages currently capped at `<19.0.0` stay capped (lifting that cap to admit React 19 is tracked separately in PF-2236 / PF-2262).
  - consumer action: ensure `react` and `react-dom` resolve to `>=17`. [PF-2237]

- [#5059](https://github.com/toptal/picasso/pull/5059) [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5) Thanks [@vedrani](https://github.com/vedrani)!
  Re-baseline the entire Picasso library to a single unified major version (v100) as part of the @base-ui/react modernization.
  - all Picasso packages are released together at v100.0.0 as one unified version.
  - no API or behavior change comes from this re-baseline itself; see each package's changelog for the specific modernization changes it received.

### Minor Changes

- [#5059](https://github.com/toptal/picasso/pull/5059) [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5) Thanks [@vedrani](https://github.com/vedrani)!
  Align the `react` and `react-dom` peer-dependency range to a uniform `>=17.0.0 < 19.0.0` across all Picasso packages.
  - previously the base-UI-migrated packages declared an uncapped `react` peer (`>=17.0.0`) while the rest were capped at `< 19.0.0`; this unifies the whole library on one supported range so consumers see a consistent React requirement.
  - react 19 support is intentionally deferred — lifting the `< 19.0.0` cap across all packages, once validated, is tracked in PF-2262.
  - peer-range change only; no runtime or API changes.

### Patch Changes

- Updated dependencies [[`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5), [`de9dba3`](https://github.com/toptal/picasso/commit/de9dba37e3d371d4bf26fb025c555d8e679dcaa5)]:
  - @toptal/picasso-container@100.0.0
  - @toptal/picasso-utils@100.0.0
  - @toptal/picasso-file-input@100.0.0
  - @toptal/picasso-form@100.0.0
  - @toptal/picasso-modal@100.0.0
  - @toptal/picasso-outlined-input@100.0.0
  - @toptal/picasso-shared@100.0.0
  - @toptal/picasso-tailwind@100.0.0
  - @toptal/picasso-select@100.0.0
  - @toptal/picasso-button@100.0.0
  - @toptal/picasso-icons@100.0.0
  - @toptal/picasso-image@100.0.0
  - @toptal/picasso-input@100.0.0
  - @toptal/picasso-input-adornment@100.0.0
  - @toptal/picasso-link@100.0.0
  - @toptal/picasso-list@100.0.0
  - @toptal/picasso-tailwind-merge@100.0.0
  - @toptal/picasso-typography@100.0.0

## 19.0.2

### Patch Changes

- Updated dependencies [[`c40f4aa`](https://github.com/toptal/picasso/commit/c40f4aa6b465a22b54a316c1088b59cd63724b9d)]:
  - @toptal/picasso-link@4.1.0
  - @toptal/picasso-typography@5.1.0
  - @toptal/picasso-button@5.0.2
  - @toptal/picasso-file-input@5.0.2
  - @toptal/picasso-form@7.0.2
  - @toptal/picasso-list@5.0.23
  - @toptal/picasso-modal@4.0.2
  - @toptal/picasso-select@5.0.3
  - @toptal/picasso-outlined-input@5.1.1
  - @toptal/picasso-input@5.1.1

## 19.0.1

### Patch Changes

- Updated dependencies [[`2138467`](https://github.com/toptal/picasso/commit/213846767c9966af17fee89c58c4fc95c36d70e1)]:
  - @toptal/picasso-outlined-input@5.1.0
  - @toptal/picasso-input@5.1.0
  - @toptal/picasso-select@5.0.2

## 19.0.0

### Major Changes

- [#4963](https://github.com/toptal/picasso/pull/4963) [`440f217`](https://github.com/toptal/picasso/commit/440f217c1748d09beeca90e5277d2137d4251897) Thanks [@dulishkovych](https://github.com/dulishkovych)!
  [PF-2031] Upgrade TypeScript to v5.5 and align davinci tooling to v25/v15/v19/v8/v3
  **BREAKING:** the `typescript` peer dependency on every published package moves from `~4.7.0` to `^5.5.0`. Consumers must be on TypeScript 5.5 or newer to install these packages. No other consumer code changes should be required — see "Public type surface" below.
  Picasso now builds against TypeScript 5.5 and pulls its lint/test/codegen infrastructure from `@toptal/davinci-syntax@25`, `@toptal/davinci-engine@15`, `@toptal/davinci-qa@19.1`, `@toptal/davinci-ci@8`, and `@toptal/davinci-code@3` (the stable releases of toptal/davinci#2677). Build, typecheck, and lint all pass clean (0 errors).
  Public type surface:
  - the `OverridableComponent<P>` type in `@toptal/picasso-shared` is rewritten as a single-signature interface `(props: P & { [key: string]: any }) => JSX.Element | null`. declared fields of `P` remain strictly typed at JSX call sites (e.g. `<Button size={42} />` still errors), and any other prop is accepted untyped. this preserves the polymorphic `as`-prop usage pattern and lets `forwardRef<R, P>(...)` assign directly without an escape hatch. trade-off versus the pre-PF-2031 shape: TypeScript no longer pulls prop types FROM the `as` target — `<Button as={Link} to={...} />` does not validate `to` against `Link`'s props. full polymorphic-inheritance typing for the `as` prop is tracked in FF-125.
    Internal type adjustments in `Tagselector`, `Container`, `Menu`, `PromptModal`, and `NumberInput` (not publicly exported) resolve build/lint regressions surfaced by `@typescript-eslint` v8. `OverviewBlock`, `Page`, `Breadcrumbs`, `Button`, `ButtonBase`, `ButtonCircular`, `MenuItem`, `Link`, and `SidebarItem` compile cleanly without source changes under the new `OverridableComponent` shape. `ButtonAction` got a one-line internal fix (an `icon` helper returning `null` where `ReactElement | undefined` was declared) that the stricter declared-prop typing in the new shape surfaced.

### Patch Changes

- Updated dependencies [[`440f217`](https://github.com/toptal/picasso/commit/440f217c1748d09beeca90e5277d2137d4251897)]:
  - @toptal/picasso-shared@16.0.0
  - @toptal/picasso-container@3.1.5
  - @toptal/picasso-list@5.0.22
  - @toptal/picasso-select@5.0.1
  - @toptal/picasso-button@5.0.1
  - @toptal/picasso-form@7.0.1
  - @toptal/picasso-icons@1.15.3
  - @toptal/picasso-link@4.0.1
  - @toptal/picasso-modal@4.0.1
  - @toptal/picasso-typography@5.0.1
  - @toptal/picasso-utils@4.0.1
  - @toptal/picasso-file-input@5.0.1
  - @toptal/picasso-input@5.0.1
  - @toptal/picasso-input-adornment@4.0.1
  - @toptal/picasso-outlined-input@5.0.1
  - @toptal/picasso-image@3.0.6

## 18.0.0

### Major Changes

- [#4898](https://github.com/toptal/picasso/pull/4898) [`e93f40b`](https://github.com/toptal/picasso/commit/e93f40bf03c4ea943ff9561c2dd032125a05ffc1) Thanks [@javier-delgado](https://github.com/javier-delgado)!
  Upgraded Tailwind CSS from v3 to v4:
  - updated `tailwindcss` peer dependency from `^3.4.10` to `^4.2.1`
  - updated deprecated utility classes
  - min node version is 20 or higher

### Patch Changes

- Updated dependencies [[`e93f40b`](https://github.com/toptal/picasso/commit/e93f40bf03c4ea943ff9561c2dd032125a05ffc1)]:
  - @toptal/picasso-input-adornment@4.0.0
  - @toptal/picasso-outlined-input@5.0.0
  - @toptal/picasso-typography@5.0.0
  - @toptal/picasso-file-input@5.0.0
  - @toptal/picasso-button@5.0.0
  - @toptal/picasso-select@5.0.0
  - @toptal/picasso-input@5.0.0
  - @toptal/picasso-modal@4.0.0
  - @toptal/picasso-utils@4.0.0
  - @toptal/picasso-form@7.0.0
  - @toptal/picasso-link@4.0.0
  - @toptal/picasso-container@3.1.4
  - @toptal/picasso-list@5.0.21
  - @toptal/picasso-icons@1.15.2
  - @toptal/picasso-image@3.0.5

## 17.2.13

### Patch Changes

- Updated dependencies [[`cacac17`](https://github.com/toptal/picasso/commit/cacac17c4d378c3250dc68ecfc111f6d82ebad0d)]:
  - @toptal/picasso-icons@1.15.1
  - @toptal/picasso-button@4.0.32
  - @toptal/picasso-file-input@4.0.32
  - @toptal/picasso-form@6.3.12
  - @toptal/picasso-input@4.1.12
  - @toptal/picasso-input-adornment@3.0.18
  - @toptal/picasso-list@5.0.20
  - @toptal/picasso-modal@3.2.11
  - @toptal/picasso-outlined-input@4.1.12
  - @toptal/picasso-select@4.1.12

## 17.2.12

### Patch Changes

- [#4890](https://github.com/toptal/picasso/pull/4890) [`87e26e9`](https://github.com/toptal/picasso/commit/87e26e92f358c28129074e16bf9b8a19ed34c665) Thanks [@dulishkovych](https://github.com/dulishkovych)!
- bump lexical package version to 0.11.3

- Updated dependencies [[`2adb04e`](https://github.com/toptal/picasso/commit/2adb04ec87a955ef8e6bf7631ea50f2e485418f2)]:
  - @toptal/picasso-container@3.1.3
  - @toptal/picasso-select@4.1.11
  - @toptal/picasso-button@4.0.31
  - @toptal/picasso-file-input@4.0.31
  - @toptal/picasso-form@6.3.11
  - @toptal/picasso-input@4.1.11
  - @toptal/picasso-input-adornment@3.0.17
  - @toptal/picasso-list@5.0.19
  - @toptal/picasso-modal@3.2.10
  - @toptal/picasso-outlined-input@4.1.11

## 17.2.11

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-form@6.3.10
  - @toptal/picasso-file-input@4.0.30
  - @toptal/picasso-input@4.1.10
  - @toptal/picasso-outlined-input@4.1.10
  - @toptal/picasso-select@4.1.10

## 17.2.10

### Patch Changes

- Updated dependencies [[`abcf8ba`](https://github.com/toptal/picasso/commit/abcf8ba420a61cef49b769cc06e3fc946b53587e)]:
  - @toptal/picasso-icons@1.15.0
  - @toptal/picasso-button@4.0.30
  - @toptal/picasso-file-input@4.0.29
  - @toptal/picasso-form@6.3.9
  - @toptal/picasso-input@4.1.9
  - @toptal/picasso-input-adornment@3.0.16
  - @toptal/picasso-list@5.0.18
  - @toptal/picasso-modal@3.2.9
  - @toptal/picasso-outlined-input@4.1.9
  - @toptal/picasso-select@4.1.9

## 17.2.9

### Patch Changes

- Updated dependencies [[`b86c8e9`](https://github.com/toptal/picasso/commit/b86c8e9fcdcac1de21658a5cd9160b13ec67b626)]:
  - @toptal/picasso-icons@1.14.1
  - @toptal/picasso-button@4.0.29
  - @toptal/picasso-file-input@4.0.28
  - @toptal/picasso-form@6.3.8
  - @toptal/picasso-input@4.1.8
  - @toptal/picasso-input-adornment@3.0.15
  - @toptal/picasso-list@5.0.17
  - @toptal/picasso-modal@3.2.8
  - @toptal/picasso-outlined-input@4.1.8
  - @toptal/picasso-select@4.1.8

## 17.2.8

### Patch Changes

- Updated dependencies [[`e560451`](https://github.com/toptal/picasso/commit/e560451cadbe97ddf6f23d7bd7fc5f75939bbef0)]:
  - @toptal/picasso-icons@1.14.0
  - @toptal/picasso-button@4.0.28
  - @toptal/picasso-file-input@4.0.27
  - @toptal/picasso-form@6.3.7
  - @toptal/picasso-input@4.1.7
  - @toptal/picasso-input-adornment@3.0.14
  - @toptal/picasso-list@5.0.16
  - @toptal/picasso-modal@3.2.7
  - @toptal/picasso-outlined-input@4.1.7
  - @toptal/picasso-select@4.1.7

## 17.2.7

### Patch Changes

- Updated dependencies [[`a4a1be2`](https://github.com/toptal/picasso/commit/a4a1be209b4a671dd660e103b4f91ade4e0d6bf9)]:
  - @toptal/picasso-icons@1.13.2
  - @toptal/picasso-button@4.0.27
  - @toptal/picasso-file-input@4.0.26
  - @toptal/picasso-form@6.3.6
  - @toptal/picasso-input@4.1.6
  - @toptal/picasso-input-adornment@3.0.13
  - @toptal/picasso-list@5.0.15
  - @toptal/picasso-modal@3.2.6
  - @toptal/picasso-outlined-input@4.1.6
  - @toptal/picasso-select@4.1.6

## 17.2.6

### Patch Changes

- Updated dependencies [[`dc8fc52`](https://github.com/toptal/picasso/commit/dc8fc520aeabdae9f0c56f158915777b961bdbf6)]:
  - @toptal/picasso-icons@1.13.1
  - @toptal/picasso-button@4.0.26
  - @toptal/picasso-file-input@4.0.25
  - @toptal/picasso-form@6.3.5
  - @toptal/picasso-input@4.1.5
  - @toptal/picasso-input-adornment@3.0.12
  - @toptal/picasso-list@5.0.14
  - @toptal/picasso-modal@3.2.5
  - @toptal/picasso-outlined-input@4.1.5
  - @toptal/picasso-select@4.1.5

## 17.2.5

### Patch Changes

- [#4797](https://github.com/toptal/picasso/pull/4797) [`c90ccde`](https://github.com/toptal/picasso/commit/c90ccdefa944fc3576bcccb060bb68119a7807e6) Thanks [@sashuk](https://github.com/sashuk)!
- stop using deprecated way of specifying default component property values (`.defaultProps` will not be supported in the future, please see [this React issue](https://github.com/facebook/react/issues/29233) for details)

- Updated dependencies [[`c90ccde`](https://github.com/toptal/picasso/commit/c90ccdefa944fc3576bcccb060bb68119a7807e6)]:
  - @toptal/picasso-outlined-input@4.1.4
  - @toptal/picasso-file-input@4.0.24
  - @toptal/picasso-button@4.0.25
  - @toptal/picasso-select@4.1.4
  - @toptal/picasso-image@3.0.4
  - @toptal/picasso-input@4.1.4
  - @toptal/picasso-modal@3.2.4
  - @toptal/picasso-form@6.3.4
  - @toptal/picasso-link@3.0.7
  - @toptal/picasso-list@5.0.13

## 17.2.4

### Patch Changes

- Updated dependencies [[`66c575f`](https://github.com/toptal/picasso/commit/66c575f22b0a76f1d17c2d22918146f2cadd5d8b)]:
  - @toptal/picasso-icons@1.13.0
  - @toptal/picasso-button@4.0.24
  - @toptal/picasso-file-input@4.0.23
  - @toptal/picasso-form@6.3.3
  - @toptal/picasso-input@4.1.3
  - @toptal/picasso-input-adornment@3.0.11
  - @toptal/picasso-list@5.0.12
  - @toptal/picasso-modal@3.2.3
  - @toptal/picasso-outlined-input@4.1.3
  - @toptal/picasso-select@4.1.3

## 17.2.3

### Patch Changes

- [#4823](https://github.com/toptal/picasso/pull/4823) [`d4431db`](https://github.com/toptal/picasso/commit/d4431db5b1f85dd4748ebf23763329cd66c14d05) Thanks [@danganiev-tt](https://github.com/danganiev-tt)!
- text length plugin now counts the default value on mount

## 17.2.2

### Patch Changes

- Updated dependencies [[`dae5bce`](https://github.com/toptal/picasso/commit/dae5bce794a5c4f6406449c83a6e425cfcafff0f)]:
  - @toptal/picasso-typography@4.0.4
  - @toptal/picasso-file-input@4.0.22
  - @toptal/picasso-button@4.0.23
  - @toptal/picasso-form@6.3.2
  - @toptal/picasso-link@3.0.6
  - @toptal/picasso-list@5.0.11
  - @toptal/picasso-modal@3.2.2
  - @toptal/picasso-select@4.1.2
  - @toptal/picasso-outlined-input@4.1.2
  - @toptal/picasso-input@4.1.2

## 17.2.1

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-select@4.1.1
  - @toptal/picasso-button@4.0.22
  - @toptal/picasso-file-input@4.0.21
  - @toptal/picasso-modal@3.2.1
  - @toptal/picasso-outlined-input@4.1.1
  - @toptal/picasso-form@6.3.1
  - @toptal/picasso-input@4.1.1

## 17.2.0

### Minor Changes

- [#4775](https://github.com/toptal/picasso/pull/4775) [`290e2f4`](https://github.com/toptal/picasso/commit/290e2f4520f8675f7e29bca79d8cdea847078598) Thanks [@dulishkovych](https://github.com/dulishkovych)!

### Changes

- added support for warning status on form fields

### Patch Changes

- Updated dependencies [[`290e2f4`](https://github.com/toptal/picasso/commit/290e2f4520f8675f7e29bca79d8cdea847078598)]:
  - @toptal/picasso-outlined-input@4.1.0
  - @toptal/picasso-select@4.1.0
  - @toptal/picasso-input@4.1.0
  - @toptal/picasso-form@6.3.0
  - @toptal/picasso-file-input@4.0.20

## 17.1.0

### Minor Changes

- [#4763](https://github.com/toptal/picasso/pull/4763) [`98d995a`](https://github.com/toptal/picasso/commit/98d995aae407d64aa4d5417294235a3e53b1c986) Thanks [@pudek357](https://github.com/pudek357)!

### RichText

- allow to customize RichText components

## 17.0.21

### Patch Changes

- Updated dependencies [[`890ac65`](https://github.com/toptal/picasso/commit/890ac6591e17c7cabc5c22c7509a8164ef2d3944)]:
  - @toptal/picasso-modal@3.2.0

## 17.0.20

### Patch Changes

- Updated dependencies [[`6c0bb76`](https://github.com/toptal/picasso/commit/6c0bb760cb87de2e2225adcb2664de2a84ae2447)]:
  - @toptal/picasso-modal@3.1.0
  - @toptal/picasso-utils@3.1.0
  - @toptal/picasso-select@4.0.20
  - @toptal/picasso-button@4.0.21
  - @toptal/picasso-container@3.1.2
  - @toptal/picasso-file-input@4.0.19
  - @toptal/picasso-form@6.2.1
  - @toptal/picasso-icons@1.12.1
  - @toptal/picasso-image@3.0.3
  - @toptal/picasso-input@4.0.20
  - @toptal/picasso-input-adornment@3.0.10
  - @toptal/picasso-link@3.0.5
  - @toptal/picasso-list@5.0.10
  - @toptal/picasso-outlined-input@4.0.20
  - @toptal/picasso-typography@4.0.3

## 17.0.19

### Patch Changes

- Updated dependencies [[`8d415f6`](https://github.com/toptal/picasso/commit/8d415f60ed7dc215ea26d0cd08085f3d38e42638), [`8d415f6`](https://github.com/toptal/picasso/commit/8d415f60ed7dc215ea26d0cd08085f3d38e42638)]:
  - @toptal/picasso-form@6.2.0
  - @toptal/picasso-button@4.0.20
  - @toptal/picasso-file-input@4.0.18
  - @toptal/picasso-input@4.0.19
  - @toptal/picasso-outlined-input@4.0.19
  - @toptal/picasso-select@4.0.19
  - @toptal/picasso-modal@3.0.31

## 17.0.18

### Patch Changes

- Updated dependencies [[`d7ba29a`](https://github.com/toptal/picasso/commit/d7ba29af8935cc97ab7aa48fbe79d63a7403060a)]:
  - @toptal/picasso-icons@1.12.0
  - @toptal/picasso-button@4.0.19
  - @toptal/picasso-file-input@4.0.17
  - @toptal/picasso-form@6.1.8
  - @toptal/picasso-input@4.0.18
  - @toptal/picasso-input-adornment@3.0.9
  - @toptal/picasso-list@5.0.9
  - @toptal/picasso-modal@3.0.30
  - @toptal/picasso-outlined-input@4.0.18
  - @toptal/picasso-select@4.0.18

## 17.0.17

### Patch Changes

- Updated dependencies [[`bb47d73`](https://github.com/toptal/picasso/commit/bb47d739884b873182ba45c4cea714c799e0fccd)]:
  - @toptal/picasso-button@4.0.18
  - @toptal/picasso-file-input@4.0.16
  - @toptal/picasso-modal@3.0.29
  - @toptal/picasso-outlined-input@4.0.17
  - @toptal/picasso-input@4.0.17
  - @toptal/picasso-select@4.0.17

## 17.0.16

### Patch Changes

- Updated dependencies [[`37b95cc`](https://github.com/toptal/picasso/commit/37b95ccd1a28aeb9971f1b8ab27cdcc2190854a8)]:
  - @toptal/picasso-icons@1.11.0
  - @toptal/picasso-button@4.0.17
  - @toptal/picasso-file-input@4.0.15
  - @toptal/picasso-form@6.1.7
  - @toptal/picasso-input@4.0.16
  - @toptal/picasso-input-adornment@3.0.8
  - @toptal/picasso-list@5.0.8
  - @toptal/picasso-modal@3.0.28
  - @toptal/picasso-outlined-input@4.0.16
  - @toptal/picasso-select@4.0.16

## 17.0.15

### Patch Changes

- Updated dependencies [[`bad3a6d`](https://github.com/toptal/picasso/commit/bad3a6dd4dbdfef0a06b47a6e33aa1530eaca8ed)]:
  - @toptal/picasso-icons@1.10.0
  - @toptal/picasso-button@4.0.16
  - @toptal/picasso-file-input@4.0.14
  - @toptal/picasso-form@6.1.6
  - @toptal/picasso-input@4.0.15
  - @toptal/picasso-input-adornment@3.0.7
  - @toptal/picasso-list@5.0.7
  - @toptal/picasso-modal@3.0.27
  - @toptal/picasso-outlined-input@4.0.15
  - @toptal/picasso-select@4.0.15

## 17.0.14

### Patch Changes

- Updated dependencies [[`41357fe`](https://github.com/toptal/picasso/commit/41357fe4ac2d804ce6cb7f1dbc7a8b00e7cb77df)]:
  - @toptal/picasso-icons@1.9.0
  - @toptal/picasso-button@4.0.15
  - @toptal/picasso-file-input@4.0.13
  - @toptal/picasso-form@6.1.5
  - @toptal/picasso-input@4.0.14
  - @toptal/picasso-input-adornment@3.0.6
  - @toptal/picasso-list@5.0.6
  - @toptal/picasso-modal@3.0.26
  - @toptal/picasso-outlined-input@4.0.14
  - @toptal/picasso-select@4.0.14

## 17.0.13

### Patch Changes

- Updated dependencies [[`b3868a1`](https://github.com/toptal/picasso/commit/b3868a1c174d9567b4d1638089ea5ab5f941f252)]:
  - @toptal/picasso-outlined-input@4.0.13
  - @toptal/picasso-select@4.0.13
  - @toptal/picasso-input@4.0.13

## 17.0.12

### Patch Changes

- Updated dependencies [[`0dbab90`](https://github.com/toptal/picasso/commit/0dbab90237a18e15e092355bb2f894395148e498)]:
  - @toptal/picasso-utils@3.0.0
  - @toptal/picasso-button@4.0.14
  - @toptal/picasso-container@3.1.1
  - @toptal/picasso-file-input@4.0.12
  - @toptal/picasso-form@6.1.4
  - @toptal/picasso-icons@1.8.1
  - @toptal/picasso-image@3.0.2
  - @toptal/picasso-input@4.0.12
  - @toptal/picasso-input-adornment@3.0.5
  - @toptal/picasso-link@3.0.4
  - @toptal/picasso-list@5.0.5
  - @toptal/picasso-modal@3.0.25
  - @toptal/picasso-outlined-input@4.0.12
  - @toptal/picasso-select@4.0.12
  - @toptal/picasso-typography@4.0.2

## 17.0.11

### Patch Changes

- Updated dependencies [[`f8cb675`](https://github.com/toptal/picasso/commit/f8cb675a660c22afd128bbdb76c4eeeac9f9ca27)]:
  - @toptal/picasso-icons@1.8.0
  - @toptal/picasso-button@4.0.13
  - @toptal/picasso-file-input@4.0.11
  - @toptal/picasso-form@6.1.3
  - @toptal/picasso-input@4.0.11
  - @toptal/picasso-input-adornment@3.0.4
  - @toptal/picasso-list@5.0.4
  - @toptal/picasso-modal@3.0.24
  - @toptal/picasso-outlined-input@4.0.11
  - @toptal/picasso-select@4.0.11

## 17.0.10

### Patch Changes

- Updated dependencies [[`6af79c2`](https://github.com/toptal/picasso/commit/6af79c22523e07c8f539a18093949f9c363c90ba)]:
  - @toptal/picasso-outlined-input@4.0.10
  - @toptal/picasso-select@4.0.10
  - @toptal/picasso-input@4.0.10
  - @toptal/picasso-form@6.1.2
  - @toptal/picasso-file-input@4.0.10
  - @toptal/picasso-button@4.0.12
  - @toptal/picasso-modal@3.0.23

## 17.0.9

### Patch Changes

- Updated dependencies [[`aa78d0d`](https://github.com/toptal/picasso/commit/aa78d0d45e209d8b81c2b68b87024adf55ee0434)]:
  - @toptal/picasso-button@4.0.11
  - @toptal/picasso-file-input@4.0.9
  - @toptal/picasso-modal@3.0.22
  - @toptal/picasso-outlined-input@4.0.9
  - @toptal/picasso-input@4.0.9
  - @toptal/picasso-select@4.0.9

## 17.0.8

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@4.0.10
  - @toptal/picasso-file-input@4.0.8
  - @toptal/picasso-modal@3.0.21
  - @toptal/picasso-outlined-input@4.0.8
  - @toptal/picasso-input@4.0.8
  - @toptal/picasso-select@4.0.8

## 17.0.7

### Patch Changes

- Updated dependencies [[`78656d5`](https://github.com/toptal/picasso/commit/78656d5876ea450bc142760dc1b95181378549e6)]:
  - @toptal/picasso-link@3.0.3
  - @toptal/picasso-button@4.0.9
  - @toptal/picasso-file-input@4.0.7
  - @toptal/picasso-modal@3.0.20
  - @toptal/picasso-outlined-input@4.0.7
  - @toptal/picasso-select@4.0.7
  - @toptal/picasso-input@4.0.7

## 17.0.6

### Patch Changes

- Updated dependencies [[`2880a4b`](https://github.com/toptal/picasso/commit/2880a4b68cb4676be3b91b416f45a87d201df715)]:
  - @toptal/picasso-outlined-input@4.0.6
  - @toptal/picasso-button@4.0.8
  - @toptal/picasso-modal@3.0.19
  - @toptal/picasso-input@4.0.6
  - @toptal/picasso-select@4.0.6
  - @toptal/picasso-file-input@4.0.6

## 17.0.5

### Patch Changes

- Updated dependencies [[`0d88ec7`](https://github.com/toptal/picasso/commit/0d88ec7dfab46c4eb02669ee8d69a921e6cac569)]:
  - @toptal/picasso-icons@1.7.0
  - @toptal/picasso-button@4.0.7
  - @toptal/picasso-file-input@4.0.5
  - @toptal/picasso-form@6.1.1
  - @toptal/picasso-input@4.0.5
  - @toptal/picasso-input-adornment@3.0.3
  - @toptal/picasso-list@5.0.3
  - @toptal/picasso-modal@3.0.18
  - @toptal/picasso-outlined-input@4.0.5
  - @toptal/picasso-select@4.0.5

## 17.0.4

### Patch Changes

- [#4529](https://github.com/toptal/picasso/pull/4529) [`e7e45d2`](https://github.com/toptal/picasso/commit/e7e45d2349d548bee964db8aebe55c5326725329) Thanks [@TomasSlama](https://github.com/TomasSlama)!
- fix spacing between buttons

- Updated dependencies [[`e7e45d2`](https://github.com/toptal/picasso/commit/e7e45d2349d548bee964db8aebe55c5326725329)]:
  - @toptal/picasso-button@4.0.6
  - @toptal/picasso-select@4.0.4
  - @toptal/picasso-file-input@4.0.4
  - @toptal/picasso-modal@3.0.17
  - @toptal/picasso-outlined-input@4.0.4
  - @toptal/picasso-input@4.0.4

## 17.0.3

### Patch Changes

- [#4541](https://github.com/toptal/picasso/pull/4541) [`be813d1`](https://github.com/toptal/picasso/commit/be813d167816fb899037fda038c92abee73c0b39) Thanks [@ruslan-sed](https://github.com/ruslan-sed)!
- fix background and border color for disabled state

- Updated dependencies [[`be813d1`](https://github.com/toptal/picasso/commit/be813d167816fb899037fda038c92abee73c0b39), [`be813d1`](https://github.com/toptal/picasso/commit/be813d167816fb899037fda038c92abee73c0b39)]:
  - @toptal/picasso-form@6.1.0
  - @toptal/picasso-outlined-input@4.0.3
  - @toptal/picasso-file-input@4.0.3
  - @toptal/picasso-input@4.0.3
  - @toptal/picasso-select@4.0.3
  - @toptal/picasso-button@4.0.5
  - @toptal/picasso-modal@3.0.16

## 17.0.2

### Patch Changes

- Updated dependencies [[`2984ddf`](https://github.com/toptal/picasso/commit/2984ddf167dfc3a08ab7e978ef31ebfc69eae163)]:
  - @toptal/picasso-link@3.0.2
  - @toptal/picasso-button@4.0.4
  - @toptal/picasso-file-input@4.0.2
  - @toptal/picasso-modal@3.0.15
  - @toptal/picasso-outlined-input@4.0.2
  - @toptal/picasso-select@4.0.2
  - @toptal/picasso-input@4.0.2

## 17.0.1

### Patch Changes

- Updated dependencies [[`b44b4bb`](https://github.com/toptal/picasso/commit/b44b4bbc12075d379a87395c3786736007bedc98)]:
  - @toptal/picasso-container@3.1.0
  - @toptal/picasso-button@4.0.3
  - @toptal/picasso-file-input@4.0.1
  - @toptal/picasso-form@6.0.1
  - @toptal/picasso-input@4.0.1
  - @toptal/picasso-input-adornment@3.0.2
  - @toptal/picasso-list@5.0.2
  - @toptal/picasso-select@4.0.1
  - @toptal/picasso-modal@3.0.14
  - @toptal/picasso-outlined-input@4.0.1

## 17.0.0

### Major Changes

- [#4531](https://github.com/toptal/picasso/pull/4531) [`1bf35ad`](https://github.com/toptal/picasso/commit/1bf35ad42af6d0a457972064e355ad1181dea6a0) Thanks [@AdrianContiu](https://github.com/AdrianContiu)!

### Autocomplete, DatePicker, Input, NumberInput, OutlinedInput, PasswordInput, Select, TagSelector, TimePicker, RichTextEditor

- `error` no longer exists as a prop. It has been replaced by `status` which support success and error states.

### Patch Changes

- Updated dependencies [[`1bf35ad`](https://github.com/toptal/picasso/commit/1bf35ad42af6d0a457972064e355ad1181dea6a0), [`031e242`](https://github.com/toptal/picasso/commit/031e242924442575d7dbafcc8a644b5ec03658de), [`80407eb`](https://github.com/toptal/picasso/commit/80407eb734c69894ee6d2dadd3e773752fc43c5d)]:
  - @toptal/picasso-outlined-input@4.0.0
  - @toptal/picasso-select@4.0.0
  - @toptal/picasso-input@4.0.0
  - @toptal/picasso-file-input@4.0.0
  - @toptal/picasso-form@6.0.0
  - @toptal/picasso-utils@2.0.0
  - @toptal/picasso-button@4.0.2
  - @toptal/picasso-container@3.0.1
  - @toptal/picasso-icons@1.6.1
  - @toptal/picasso-image@3.0.1
  - @toptal/picasso-input-adornment@3.0.1
  - @toptal/picasso-link@3.0.1
  - @toptal/picasso-list@5.0.1
  - @toptal/picasso-modal@3.0.13
  - @toptal/picasso-typography@4.0.1

## 16.0.1

### Patch Changes

- Updated dependencies [[`8a29ff0`](https://github.com/toptal/picasso/commit/8a29ff092ed06d4b2fbaf0b4d1ad98eeebea3c43)]:
  - @toptal/picasso-list@5.0.0

## 16.0.0

### Major Changes

- [#4526](https://github.com/toptal/picasso/pull/4526) [`310302a`](https://github.com/toptal/picasso/commit/310302a66ec446973398cee560d38ba9bf716fbd) Thanks [@angelinastavniiciuc](https://github.com/angelinastavniiciuc)!
- revert add `expandIconPlacement` prop to Picasso Accordion

### Patch Changes

- Updated dependencies [[`310302a`](https://github.com/toptal/picasso/commit/310302a66ec446973398cee560d38ba9bf716fbd)]:
  - @toptal/picasso-file-input@3.0.0

## 15.0.5

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-file-input@2.0.14

## 15.0.4

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@4.0.1
  - @toptal/picasso-file-input@2.0.13
  - @toptal/picasso-modal@3.0.12
  - @toptal/picasso-outlined-input@3.0.1
  - @toptal/picasso-input@3.0.14
  - @toptal/picasso-select@3.0.3

## 15.0.3

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-select@3.0.2

## 15.0.2

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-select@3.0.1

## 15.0.1

### Patch Changes

- Updated dependencies [[`1f9def0`](https://github.com/toptal/picasso/commit/1f9def0a6f588d9e96eab0bb4829c6165c04f830)]:
  - @toptal/picasso-list@4.0.0

## 15.0.0

### Major Changes

- [#4500](https://github.com/toptal/picasso/pull/4500) [`3ed8c02`](https://github.com/toptal/picasso/commit/3ed8c0271982a82dd9cdc6b967c63656afd3654f) Thanks [@ruslan-sed](https://github.com/ruslan-sed)!
- update version of `@toptal/picasso-tailwind-merge` peer dependency

### Patch Changes

- Updated dependencies [[`3ed8c02`](https://github.com/toptal/picasso/commit/3ed8c0271982a82dd9cdc6b967c63656afd3654f)]:
  - @toptal/picasso-button@4.0.0
  - @toptal/picasso-container@3.0.0
  - @toptal/picasso-form@5.0.0
  - @toptal/picasso-image@3.0.0
  - @toptal/picasso-input-adornment@3.0.0
  - @toptal/picasso-link@3.0.0
  - @toptal/picasso-outlined-input@3.0.0
  - @toptal/picasso-select@3.0.0
  - @toptal/picasso-typography@4.0.0
  - @toptal/picasso-file-input@2.0.12
  - @toptal/picasso-modal@3.0.11
  - @toptal/picasso-input@3.0.13
  - @toptal/picasso-list@3.0.2

## 14.0.15

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@3.0.10
  - @toptal/picasso-file-input@2.0.11
  - @toptal/picasso-modal@3.0.10
  - @toptal/picasso-outlined-input@2.0.11
  - @toptal/picasso-input@3.0.12
  - @toptal/picasso-select@2.0.13

## 14.0.14

### Patch Changes

- Updated dependencies [[`13863c9`](https://github.com/toptal/picasso/commit/13863c98aa0b73e202b0b46f6bdedbfb9de66177)]:
  - @toptal/picasso-image@2.0.0
  - @toptal/picasso-select@2.0.12

## 14.0.13

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@3.0.9
  - @toptal/picasso-file-input@2.0.10
  - @toptal/picasso-modal@3.0.9
  - @toptal/picasso-outlined-input@2.0.10
  - @toptal/picasso-input@3.0.11
  - @toptal/picasso-select@2.0.11

## 14.0.12

### Patch Changes

- Updated dependencies [[`9f68a50`](https://github.com/toptal/picasso/commit/9f68a50c86112a8c491f0852a7da17e0db25128a)]:
  - @toptal/picasso-form@4.1.4
  - @toptal/picasso-file-input@2.0.9
  - @toptal/picasso-input@3.0.10
  - @toptal/picasso-outlined-input@2.0.9
  - @toptal/picasso-select@2.0.10
  - @toptal/picasso-button@3.0.8
  - @toptal/picasso-modal@3.0.8

## 14.0.11

### Patch Changes

- Updated dependencies [[`eb2193e`](https://github.com/toptal/picasso/commit/eb2193e4f2b5ba18c492403dd6db6504c21b0ae8)]:
  - @toptal/picasso-input@3.0.9
  - @toptal/picasso-select@2.0.9

## 14.0.10

### Patch Changes

- Updated dependencies [[`f86b1ce`](https://github.com/toptal/picasso/commit/f86b1ced3fa3b82ed75bc9417aa69c5a85e4b4de)]:
  - @toptal/picasso-outlined-input@2.0.8
  - @toptal/picasso-input@3.0.8
  - @toptal/picasso-select@2.0.8

## 14.0.9

### Patch Changes

- [#4459](https://github.com/toptal/picasso/pull/4459) [`c4bc6d6`](https://github.com/toptal/picasso/commit/c4bc6d65542a4e16af43a21f2d261fd13b43774f) Thanks [@yvniTop](https://github.com/yvniTop)!
- handle long string line break

## 14.0.8

### Patch Changes

- Updated dependencies [[`5fcbb88`](https://github.com/toptal/picasso/commit/5fcbb88dd0b1dd4abb9839687875753bf078c105)]:
  - @toptal/picasso-file-input@2.0.8

## 14.0.7

### Patch Changes

- Updated dependencies [[`f084dd3`](https://github.com/toptal/picasso/commit/f084dd34bd262db8efb00c7c9c8638eb284c2f1f)]:
  - @toptal/picasso-form@4.1.3
  - @toptal/picasso-button@3.0.7
  - @toptal/picasso-file-input@2.0.7
  - @toptal/picasso-input@3.0.7
  - @toptal/picasso-outlined-input@2.0.7
  - @toptal/picasso-select@2.0.7
  - @toptal/picasso-modal@3.0.7

## 14.0.6

### Patch Changes

- Updated dependencies [[`8b2bc9d`](https://github.com/toptal/picasso/commit/8b2bc9d596317060845e4b5c8a48c5c178d72f5f)]:
  - @toptal/picasso-form@4.1.2
  - @toptal/picasso-file-input@2.0.6
  - @toptal/picasso-input@3.0.6
  - @toptal/picasso-outlined-input@2.0.6
  - @toptal/picasso-select@2.0.6
  - @toptal/picasso-button@3.0.6
  - @toptal/picasso-modal@3.0.6

## 14.0.5

### Patch Changes

- Updated dependencies [[`22e2a67`](https://github.com/toptal/picasso/commit/22e2a674c96eb54f36d71515a6328877faae0576)]:
  - @toptal/picasso-form@4.1.1
  - @toptal/picasso-file-input@2.0.5
  - @toptal/picasso-input@3.0.5
  - @toptal/picasso-outlined-input@2.0.5
  - @toptal/picasso-select@2.0.5
  - @toptal/picasso-button@3.0.5
  - @toptal/picasso-modal@3.0.5

## 14.0.4

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@3.0.4
  - @toptal/picasso-file-input@2.0.4
  - @toptal/picasso-modal@3.0.4
  - @toptal/picasso-outlined-input@2.0.4
  - @toptal/picasso-input@3.0.4
  - @toptal/picasso-select@2.0.4

## 14.0.3

### Patch Changes

- Updated dependencies [[`2f6e42e`](https://github.com/toptal/picasso/commit/2f6e42e3adc968a48e15f0599395f79d8097eb1c)]:
  - @toptal/picasso-form@4.1.0
  - @toptal/picasso-file-input@2.0.3
  - @toptal/picasso-input@3.0.3
  - @toptal/picasso-outlined-input@2.0.3
  - @toptal/picasso-select@2.0.3
  - @toptal/picasso-button@3.0.3
  - @toptal/picasso-modal@3.0.3

## 14.0.2

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-form@4.0.2
  - @toptal/picasso-file-input@2.0.2
  - @toptal/picasso-input@3.0.2
  - @toptal/picasso-outlined-input@2.0.2
  - @toptal/picasso-select@2.0.2
  - @toptal/picasso-button@3.0.2
  - @toptal/picasso-modal@3.0.2

## 14.0.1

### Patch Changes

- Updated dependencies [[`941aaa8`](https://github.com/toptal/picasso/commit/941aaa827318acc969968b1b770ddb5bb63471a7)]:
  - @toptal/picasso-icons@1.6.0
  - @toptal/picasso-button@3.0.1
  - @toptal/picasso-file-input@2.0.1
  - @toptal/picasso-form@4.0.1
  - @toptal/picasso-input@3.0.1
  - @toptal/picasso-input-adornment@2.0.1
  - @toptal/picasso-list@3.0.1
  - @toptal/picasso-modal@3.0.1
  - @toptal/picasso-outlined-input@2.0.1
  - @toptal/picasso-select@2.0.1

## 14.0.0

### Major Changes

- [#4345](https://github.com/toptal/picasso/pull/4345) [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685) Thanks [@augustobmoura](https://github.com/augustobmoura)!
- add @toptal/picasso-tailwind-merge as peer dependency, it now needs to be provided by the project consuming the package

- [#4409](https://github.com/toptal/picasso/pull/4409) [`0351ab2`](https://github.com/toptal/picasso/commit/0351ab22db1dad0b1de81d37e4d0365b3eb5ad3f) Thanks [@AdrianContiu](https://github.com/AdrianContiu)!

### Container

- migrate to TailwindCSS, material-ui@4 is no longer required for this package
- make "@toptal/picasso-tailwind-merge": "^1.1.1" a peer dependency
- the "@toptal/picasso-tailwind" package has been updated to the latest version in peerDependencies

### Picasso, AccountSelect, Alert, ApplicationUpdateNotification, Autocomplete, Avatar, Button, Calendar, Carousel, Checkbox, DatePicker, Drawer, Dropzone, EmptyState, FileInput, Form, Helpbox, Input, InputAdornment, List, Menu, Note, Notification, NumberInput, OverviewBlock, Page, Pagination, PromptModal, Quote, Rating, Section, Select, Tabs, Timeline, TreeView, Forms, QueryBuilder, RichTextEditor, AnalyticsCharts

- the "@toptal/picasso-tailwind" package has been updated to the latest version in peerDependencies

### Patch Changes

- [#4345](https://github.com/toptal/picasso/pull/4345) [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685) Thanks [@augustobmoura](https://github.com/augustobmoura)!
- move dependency of picasso-typography MUI styles inside this package

- [#4345](https://github.com/toptal/picasso/pull/4345) [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685) Thanks [@augustobmoura](https://github.com/augustobmoura)!
- fix Select not having auto width set on RichTextEditor toolbar

- Updated dependencies [[`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`c06cf2c`](https://github.com/toptal/picasso/commit/c06cf2c21d6cd294ef4903613268e747670f252b), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`6716e0b`](https://github.com/toptal/picasso/commit/6716e0bb3178a7f452f2c79ce56dd524e9bd8685), [`0351ab2`](https://github.com/toptal/picasso/commit/0351ab22db1dad0b1de81d37e4d0365b3eb5ad3f)]:
  - @toptal/picasso-link@2.0.0
  - @toptal/picasso-select@2.0.0
  - @toptal/picasso-input-adornment@2.0.0
  - @toptal/picasso-typography@3.0.0
  - @toptal/picasso-button@3.0.0
  - @toptal/picasso-modal@3.0.0
  - @toptal/picasso-form@4.0.0
  - @toptal/picasso-outlined-input@2.0.0
  - @toptal/picasso-input@3.0.0
  - @toptal/picasso-container@2.0.0
  - @toptal/picasso-file-input@2.0.0
  - @toptal/picasso-list@3.0.0

## 13.0.16

### Patch Changes

- Updated dependencies [[`cd00880`](https://github.com/toptal/picasso/commit/cd008802e9701bb6574b3354f9d6e95c6ffc61ed)]:
  - @toptal/picasso-icons@1.5.0
  - @toptal/picasso-button@2.1.1
  - @toptal/picasso-file-input@1.0.26
  - @toptal/picasso-form@3.0.7
  - @toptal/picasso-input@2.0.8
  - @toptal/picasso-input-adornment@1.0.8
  - @toptal/picasso-list@2.0.7
  - @toptal/picasso-modal@2.0.10
  - @toptal/picasso-outlined-input@1.1.5
  - @toptal/picasso-select@1.0.30

## 13.0.15

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-select@1.0.29

## 13.0.14

### Patch Changes

- Updated dependencies [[`d2d58ab`](https://github.com/toptal/picasso/commit/d2d58ab35a0f245b7f6cc0bbea3b9b2727d8c578), [`d2d58ab`](https://github.com/toptal/picasso/commit/d2d58ab35a0f245b7f6cc0bbea3b9b2727d8c578)]:
  - @toptal/picasso-button@2.1.0
  - @toptal/picasso-file-input@1.0.25
  - @toptal/picasso-modal@2.0.9
  - @toptal/picasso-outlined-input@1.1.4
  - @toptal/picasso-input@2.0.7
  - @toptal/picasso-select@1.0.28

## 13.0.13

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-file-input@1.0.24

## 13.0.12

### Patch Changes

- Updated dependencies [[`c5651b1`](https://github.com/toptal/picasso/commit/c5651b165b82e3ac76f616d622c6f1226697f713)]:
  - @toptal/picasso-button@2.0.8
  - @toptal/picasso-file-input@1.0.23
  - @toptal/picasso-modal@2.0.8
  - @toptal/picasso-outlined-input@1.1.3
  - @toptal/picasso-input@2.0.6
  - @toptal/picasso-select@1.0.27

## 13.0.11

### Patch Changes

- Updated dependencies [[`147fc5f`](https://github.com/toptal/picasso/commit/147fc5ff8893d71a73e3f6046e7de9fd0d67a06d)]:
  - @toptal/picasso-select@1.0.26

## 13.0.10

### Patch Changes

- Updated dependencies [[`ca379cb`](https://github.com/toptal/picasso/commit/ca379cb9334324ed794074e7c7e3fddf8538b5d6)]:
  - @toptal/picasso-select@1.0.25

## 13.0.9

### Patch Changes

- Updated dependencies [[`f267743`](https://github.com/toptal/picasso/commit/f2677435e4e43253d87d5bb4105f0bb540dca56e)]:
  - @toptal/picasso-icons@1.4.0
  - @toptal/picasso-button@2.0.7
  - @toptal/picasso-file-input@1.0.22
  - @toptal/picasso-form@3.0.6
  - @toptal/picasso-input@2.0.5
  - @toptal/picasso-input-adornment@1.0.7
  - @toptal/picasso-list@2.0.6
  - @toptal/picasso-modal@2.0.7
  - @toptal/picasso-outlined-input@1.1.2
  - @toptal/picasso-select@1.0.24

## 13.0.8

### Patch Changes

- Updated dependencies [[`87ace4e`](https://github.com/toptal/picasso/commit/87ace4e92a7ec66d5312ac62cefffc41cb0899a0)]:
  - @toptal/picasso-icons@1.3.0
  - @toptal/picasso-button@2.0.6
  - @toptal/picasso-file-input@1.0.21
  - @toptal/picasso-form@3.0.5
  - @toptal/picasso-input@2.0.4
  - @toptal/picasso-input-adornment@1.0.6
  - @toptal/picasso-list@2.0.5
  - @toptal/picasso-modal@2.0.6
  - @toptal/picasso-outlined-input@1.1.1
  - @toptal/picasso-select@1.0.23

## 13.0.7

### Patch Changes

- [#4317](https://github.com/toptal/picasso/pull/4317) [`27acfb01f720505e1bfa3dad341800ba7fe1d1b2`](https://github.com/toptal/picasso/commit/27acfb01f720505e1bfa3dad341800ba7fe1d1b2) Thanks [@TomasSlama](https://github.com/TomasSlama)!
- refactor highlight and vertical layout

- Updated dependencies [[`5ce143b`](https://github.com/toptal/picasso/commit/5ce143b0cea7b98797e63114756208119790c4af), [`27acfb0`](https://github.com/toptal/picasso/commit/27acfb01f720505e1bfa3dad341800ba7fe1d1b2), [`27acfb0`](https://github.com/toptal/picasso/commit/27acfb01f720505e1bfa3dad341800ba7fe1d1b2)]:
  - @toptal/picasso-outlined-input@1.1.0
  - @toptal/picasso-select@1.0.22
  - @toptal/picasso-input@2.0.3

## 13.0.6

### Patch Changes

- Updated dependencies [[`2820f38`](https://github.com/toptal/picasso/commit/2820f38931f1b2736c4ad20b5609ca562da0d515)]:
  - @toptal/picasso-typography@2.0.2
  - @toptal/picasso-file-input@1.0.20
  - @toptal/picasso-form@3.0.4
  - @toptal/picasso-list@2.0.4
  - @toptal/picasso-modal@2.0.5
  - @toptal/picasso-select@1.0.21
  - @toptal/picasso-input@2.0.2
  - @toptal/picasso-button@2.0.5
  - @toptal/picasso-outlined-input@1.0.19

## 13.0.5

### Patch Changes

- Updated dependencies [[`978ae36`](https://github.com/toptal/picasso/commit/978ae36fa8e0306ecbffdddf1a725dc0997c3d6e)]:
  - @toptal/picasso-icons@1.2.0
  - @toptal/picasso-button@2.0.4
  - @toptal/picasso-file-input@1.0.19
  - @toptal/picasso-form@3.0.3
  - @toptal/picasso-input@2.0.1
  - @toptal/picasso-input-adornment@1.0.5
  - @toptal/picasso-list@2.0.3
  - @toptal/picasso-modal@2.0.4
  - @toptal/picasso-outlined-input@1.0.18
  - @toptal/picasso-select@1.0.20

## 13.0.4

### Patch Changes

- Updated dependencies [[`c3700ac`](https://github.com/toptal/picasso/commit/c3700ac185178d83561ee5fde0b5d259f2d0b049)]:
  - @toptal/picasso-input@2.0.0
  - @toptal/picasso-select@1.0.19

## 13.0.3

### Patch Changes

- Updated dependencies [[`81ba64e`](https://github.com/toptal/picasso/commit/81ba64e3ee6206aa7119fa2069ca685228567746)]:
  - @toptal/picasso-form@3.0.2
  - @toptal/picasso-button@2.0.3
  - @toptal/picasso-file-input@1.0.18
  - @toptal/picasso-input@1.0.17
  - @toptal/picasso-select@1.0.18
  - @toptal/picasso-modal@2.0.3
  - @toptal/picasso-outlined-input@1.0.17

## 13.0.2

### Patch Changes

- [#4303](https://github.com/toptal/picasso/pull/4303) [`98abedf74fb621f9036e6a3925631e541424133b`](https://github.com/toptal/picasso/commit/98abedf74fb621f9036e6a3925631e541424133b) Thanks [@TomasSlama](https://github.com/TomasSlama)!
- update peer dependency on `@toptal/picasso-tailwind` to have open range

- Updated dependencies [[`98abedf`](https://github.com/toptal/picasso/commit/98abedf74fb621f9036e6a3925631e541424133b)]:
  - @toptal/picasso-button@2.0.2
  - @toptal/picasso-modal@2.0.2
  - @toptal/picasso-file-input@1.0.17
  - @toptal/picasso-outlined-input@1.0.16
  - @toptal/picasso-input@1.0.16
  - @toptal/picasso-select@1.0.17

## 13.0.1

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@2.0.1
  - @toptal/picasso-select@1.0.16
  - @toptal/picasso-file-input@1.0.16
  - @toptal/picasso-modal@2.0.1
  - @toptal/picasso-outlined-input@1.0.15
  - @toptal/picasso-input@1.0.15

## 13.0.0

### Major Changes

- [#4294](https://github.com/toptal/picasso/pull/4294) [`761153604f33bd1b9427240846b2d0cbb8ae5ed4`](https://github.com/toptal/picasso/commit/761153604f33bd1b9427240846b2d0cbb8ae5ed4) Thanks [@dmaklygin](https://github.com/dmaklygin)!
- add TailwindCSS support

### Patch Changes

- Updated dependencies [[`0c9807b`](https://github.com/toptal/picasso/commit/0c9807b800ed8a992de72f47bc1263d24a2fd4d8), [`7611536`](https://github.com/toptal/picasso/commit/761153604f33bd1b9427240846b2d0cbb8ae5ed4), [`d599529`](https://github.com/toptal/picasso/commit/d599529bcb283c367b63c612fee81394e66c9740)]:
  - @toptal/picasso-button@2.0.0
  - @toptal/picasso-modal@2.0.0
  - @toptal/picasso-shared@15.0.0
  - @toptal/picasso-file-input@1.0.15
  - @toptal/picasso-outlined-input@1.0.14
  - @toptal/picasso-form@3.0.1
  - @toptal/picasso-input@1.0.14
  - @toptal/picasso-input-adornment@1.0.4
  - @toptal/picasso-list@2.0.2
  - @toptal/picasso-select@1.0.15
  - @toptal/picasso-utils@1.0.3
  - @toptal/picasso-container@1.0.3
  - @toptal/picasso-link@1.0.3
  - @toptal/picasso-typography@2.0.1
  - @toptal/picasso-icons@1.1.1
  - @toptal/picasso-image@1.0.3

## 12.0.7

### Patch Changes

- Updated dependencies [[`045081f`](https://github.com/toptal/picasso/commit/045081fe7fed880890cb16d5defd7859d1e0b147)]:
  - @toptal/picasso-form@3.0.0
  - @toptal/picasso-button@1.0.13
  - @toptal/picasso-input@1.0.13
  - @toptal/picasso-modal@1.0.13
  - @toptal/picasso-outlined-input@1.0.13
  - @toptal/picasso-file-input@1.0.14
  - @toptal/picasso-select@1.0.14

## 12.0.6

### Patch Changes

- Updated dependencies [[`c7560ae`](https://github.com/toptal/picasso/commit/c7560aed9dd41bb458c5532608ddd542890523e5)]:
  - @toptal/picasso-icons@1.1.0
  - @toptal/picasso-button@1.0.12
  - @toptal/picasso-file-input@1.0.13
  - @toptal/picasso-form@2.0.1
  - @toptal/picasso-input@1.0.12
  - @toptal/picasso-input-adornment@1.0.3
  - @toptal/picasso-list@2.0.1
  - @toptal/picasso-modal@1.0.12
  - @toptal/picasso-outlined-input@1.0.12
  - @toptal/picasso-select@1.0.13

## 12.0.5

### Patch Changes

- Updated dependencies [[`f19a613`](https://github.com/toptal/picasso/commit/f19a61397870dcfd3bb5bb2e645a3ae1be8632ce)]:
  - @toptal/picasso-button@1.0.11
  - @toptal/picasso-file-input@1.0.12
  - @toptal/picasso-modal@1.0.11
  - @toptal/picasso-outlined-input@1.0.11
  - @toptal/picasso-input@1.0.11
  - @toptal/picasso-select@1.0.12

## 12.0.4

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-button@1.0.10
  - @toptal/picasso-select@1.0.11
  - @toptal/picasso-file-input@1.0.11
  - @toptal/picasso-modal@1.0.10
  - @toptal/picasso-outlined-input@1.0.10
  - @toptal/picasso-input@1.0.10

## 12.0.3

### Patch Changes

- [#4268](https://github.com/toptal/picasso/pull/4268) [`ae3cd4ffe45a374eeb73bb7b64ff3a1a567f143b`](https://github.com/toptal/picasso/commit/ae3cd4ffe45a374eeb73bb7b64ff3a1a567f143b) Thanks [@dependabot](https://github.com/apps/dependabot)!
- bump `@emoji-mart/data` dependency

## 12.0.2

### Patch Changes

- [#4250](https://github.com/toptal/picasso/pull/4250) [`47fd7b59374386a09f853c5c45750948a00e525d`](https://github.com/toptal/picasso/commit/47fd7b59374386a09f853c5c45750948a00e525d) Thanks [@mkrl](https://github.com/mkrl)!
- migrate packages to use Picasso By Parts

## 12.0.1

### Patch Changes

- Updated dependencies []:
  - @toptal/picasso-utils@1.0.2

## 12.0.0

### Patch Changes

- Updated dependencies [[`cb9586eefcd4bad2a594d4cf9ddbbc2a65e1b334`](https://github.com/toptal/picasso/commit/cb9586eefcd4bad2a594d4cf9ddbbc2a65e1b334)]:
  - @toptal/picasso@44.0.0

## 11.0.0

### Major Changes

- [#4164](https://github.com/toptal/picasso/pull/4164) [`84d579cee65c88aeb6ba58318c43d8deb5201b30`](https://github.com/toptal/picasso/commit/84d579cee65c88aeb6ba58318c43d8deb5201b30) Thanks [@mkrl](https://github.com/mkrl)!
- migrate to Picasso by Parts
  - picasso is now distributed as a set of independent packages with the main package `@toptal/picasso` now being a collection of re-exported packages

### Patch Changes

- Updated dependencies [[`84d579cee65c88aeb6ba58318c43d8deb5201b30`](https://github.com/toptal/picasso/commit/84d579cee65c88aeb6ba58318c43d8deb5201b30)]:
  - @toptal/picasso@43.0.0
  - @toptal/picasso-shared@14.0.0
  - @toptal/picasso-utils@1.0.1

## 10.0.1

### Patch Changes

- [#4132](https://github.com/toptal/picasso/pull/4132) [`c76a0d6d0f68e50bb51927d0b6c3ebdd65c60149`](https://github.com/toptal/picasso/commit/c76a0d6d0f68e50bb51927d0b6c3ebdd65c60149) Thanks [@dependabot](https://github.com/apps/dependabot)!
- bump classnames dependency

## 10.0.0

### Patch Changes

- Updated dependencies [[`a450d3a56`](https://github.com/toptal/picasso/commit/a450d3a56526b4418b72788ae80d4c7b6927f722)]:
  - @toptal/picasso@42.0.0

## 9.0.1

### Patch Changes

- [#3949](https://github.com/toptal/picasso/pull/3949) [`6ba1fe485`](https://github.com/toptal/picasso/commit/6ba1fe485c7201940965cec4b200e39abac694e5) Thanks [@TomasSlama](https://github.com/TomasSlama)!
- disable toolbar when no selection is available

## 9.0.0

### Patch Changes

- Updated dependencies [[`53ab6f695`](https://github.com/toptal/picasso/commit/53ab6f695432a819c4cde7660f10e6e67e0f4401)]:
  - @toptal/picasso@41.0.0

## 8.0.2

### Patch Changes

- [#3906](https://github.com/toptal/picasso/pull/3906) [`3611942ee`](https://github.com/toptal/picasso/commit/3611942ee4452a6ac1bdcbaaff83609956fc3cf8) Thanks [@sashuk](https://github.com/sashuk)!

### RichTextEditor

- remove any tags from headings

## 8.0.1

### Patch Changes

- [#3907](https://github.com/toptal/picasso/pull/3907) [`932000a4d`](https://github.com/toptal/picasso/commit/932000a4d75b8339d3041b93f7f49e4fd77c5cb0) Thanks [@sashuk](https://github.com/sashuk)!

### RichTextEditor

- fix display of bold and italic text in links

## 8.0.0

### Patch Changes

- Updated dependencies [[`a9f5c85b6`](https://github.com/toptal/picasso/commit/a9f5c85b65b123826d4420acae4b3f897101e814)]:
  - @toptal/picasso@40.0.0
  - @toptal/picasso-shared@13.0.0

## 7.1.0

### Minor Changes

- [#3890](https://github.com/toptal/picasso/pull/3890) [`17e25b470`](https://github.com/toptal/picasso/commit/17e25b47007948ee31781d35e94644137707c1c8) Thanks [@sashuk](https://github.com/sashuk)!
- use new BASE spacings

## 7.0.0

### Patch Changes

- Updated dependencies [[`1ab02d0d8`](https://github.com/toptal/picasso/commit/1ab02d0d84d4a9720f5faed6dfeb0195569e00f7)]:
  - @toptal/picasso@39.0.0

## 6.0.2

### Patch Changes

- [#3842](https://github.com/toptal/picasso/pull/3842) [`8829b263a`](https://github.com/toptal/picasso/commit/8829b263afafc2c361efdd6ad35d1b0e8a942870) Thanks [@dmaklygin](https://github.com/dmaklygin)!

### RichTextEditor

- align tab sizes between RichText and RichTextEditor (in CodeBlock)

## 6.0.1

### Patch Changes

- [#3837](https://github.com/toptal/picasso/pull/3837) [`c04fe3733`](https://github.com/toptal/picasso/commit/c04fe37331addd6b894f05990a30eb23c6d70e7d) Thanks [@Gtosta96-Toptal](https://github.com/Gtosta96-Toptal)!

### RichTextEditor

- enable alt prop

## 6.0.0

### Patch Changes

- Updated dependencies [[`9a02bbdb4`](https://github.com/toptal/picasso/commit/9a02bbdb4574cbdac26a2f6e9e4cf9de65609695)]:
  - @toptal/picasso@38.0.0

## 5.0.3

### Patch Changes

- [#3830](https://github.com/toptal/picasso/pull/3830) [`7cc4f93aa`](https://github.com/toptal/picasso/commit/7cc4f93aadf07a3fdd297e6c87e15702d80f49a9) Thanks [@augustobmoura](https://github.com/augustobmoura)!

### RichTextEditor

- set width `auto` to headings select

## 5.0.2

### Patch Changes

- [#3829](https://github.com/toptal/picasso/pull/3829) [`00b4b159c`](https://github.com/toptal/picasso/commit/00b4b159c11046f747f5a1c97877bd2bb867899a) Thanks [@augustobmoura](https://github.com/augustobmoura)!

### RichTextEditor

- apply Picasso Typography styles to RichTextEditor headings

## 5.0.1

### Patch Changes

- [#3805](https://github.com/toptal/picasso/pull/3805) [`ee1456aa3`](https://github.com/toptal/picasso/commit/ee1456aa35ded27a7a7fc6dbb7319167f52d9e6a) Thanks [@sashuk](https://github.com/sashuk)!

### RichTextEditor

- fix placeholder wrap

## 5.0.0

### Major Changes

- [#3790](https://github.com/toptal/picasso/pull/3790) [`4d0ec2b97`](https://github.com/toptal/picasso/commit/4d0ec2b9767ff43399888a05b66946bc31de01d1) Thanks [@TomasSlama](https://github.com/TomasSlama)!
- add support for the code block
  - the only breaking change is the need of updating Picasso to ^37.3.0

## 4.2.1

### Patch Changes

- [#3784](https://github.com/toptal/picasso/pull/3784) [`a41d75d34`](https://github.com/toptal/picasso/commit/a41d75d34c2e2680fd078ec373ea9d1a5ec3496c) Thanks [@sashuk](https://github.com/sashuk)!
- rename files according to guidelines

## 4.2.0

### Minor Changes

- [#3761](https://github.com/toptal/picasso/pull/3761) [`bc10a745a`](https://github.com/toptal/picasso/commit/bc10a745abcfa32e9b6254b4fea476217c5c9561) Thanks [@mkrl](https://github.com/mkrl)!
- modify LinkPlugin to be able to insert links as text if nothing is selected in the editor

## 4.1.0

### Minor Changes

- [`613c1da99`](https://github.com/toptal/picasso/commit/613c1da99ba9a3b47b3e9e9f96832c6dd29215f2) Thanks [@TomasSlama](https://github.com/TomasSlama)!
- add support for highlighted inline code

## 4.0.2

### Patch Changes

- [#3745](https://github.com/toptal/picasso/pull/3745) [`e9c9d76c4`](https://github.com/toptal/picasso/commit/e9c9d76c40949204543035f7cbbb4594739f02e7) Thanks [@mkrl](https://github.com/mkrl)!
- fix internal Lexical state being initialized without empty paragraph when `{ root: { children: [] } }` is provided as a default value
  - fix editor crash when empty list is being inserted into the editor with no paragraph

## 4.0.1

### Patch Changes

- [#3733](https://github.com/toptal/picasso/pull/3733) [`bbea3a6b8`](https://github.com/toptal/picasso/commit/bbea3a6b8a461e7dc33976068dacaeeda5dd665f) Thanks [@TomasSlama](https://github.com/TomasSlama)!

### RichTextEditor

- return `id` to the toolbar for backward compatibility

## 4.0.0

### Major Changes

- [#3723](https://github.com/toptal/picasso/pull/3723) [`11d846365`](https://github.com/toptal/picasso/commit/11d846365006281218dcf36a4b322618183963ff) Thanks [@TomasSlama](https://github.com/TomasSlama)!

### RichText

- add support for images ([example](https://picasso.toptal.net/?path=/story/forms-richtexteditor--richtexteditor#image-upload))
- update peer dependency of Picasso to `37.1.0` (BREAKING CHANGE)

## 3.1.0

### Minor Changes

- [#3708](https://github.com/toptal/picasso/pull/3708) [`f3b2622cd`](https://github.com/toptal/picasso/commit/f3b2622cd7f6ad8cdf53cec3b0dae1b9222558a0) Thanks [@augustobmoura](https://github.com/augustobmoura)!

### EmojiPlugin

- implement emoji plugin as a component

### Patch Changes

- [#3708](https://github.com/toptal/picasso/pull/3708) [`f3b2622cd`](https://github.com/toptal/picasso/commit/f3b2622cd7f6ad8cdf53cec3b0dae1b9222558a0) Thanks [@augustobmoura](https://github.com/augustobmoura)!

### RichTextEditorToolbar

- add groups for component plugins using the Toolbar portal automatically

## 3.0.0

### Patch Changes

- [#3716](https://github.com/toptal/picasso/pull/3716) [`25f9fd26c`](https://github.com/toptal/picasso/commit/25f9fd26cf4492a011bccd6b78021cf11fb65020) Thanks [@mkrl](https://github.com/mkrl)!
- updated Lexical editor to 0.11.1
  - fixed extra line breaks appearing when copy/pasting HTML content into the editor
  - fixed `RichText` preview component to render `strong` + `h3` tags at the same time correctly
- Updated dependencies [[`7fe284d96`](https://github.com/toptal/picasso/commit/7fe284d96dea180744f4f3eb6c274517b5a24153)]:
  - @toptal/picasso@37.0.0

## 2.1.0

### Minor Changes

- [#3607](https://github.com/toptal/picasso/pull/3607) [`e122dee5d`](https://github.com/toptal/picasso/commit/e122dee5d7ec036d3c24234075ac339ea16d469b) Thanks [@dmaklygin](https://github.com/dmaklygin)!
- replace Quill with Lexical editor (no existing API changes)
  - add new plugin API

## 2.0.1

### Patch Changes

- [#3665](https://github.com/toptal/picasso/pull/3665) [`2e8a86f30`](https://github.com/toptal/picasso/commit/2e8a86f30a7b165d7767775685c6180b83f3a91d) Thanks [@sashuk](https://github.com/sashuk)!
- properties were added to block Grammarly from accessing rich text editor fields

## 2.0.0

### Patch Changes

- Updated dependencies [[`d4795a8a5`](https://github.com/toptal/picasso/commit/d4795a8a5fb9f36ae724c0cddf80822701e753cc)]:
  - @toptal/picasso@36.0.0

## 1.0.1

### Patch Changes

- [#3652](https://github.com/toptal/picasso/pull/3652) [`6b3b4111c`](https://github.com/toptal/picasso/commit/6b3b4111c7836b2b8a3b435205a25ad75d120c4e) Thanks [@dmaklygin](https://github.com/dmaklygin)!

### RichTextEditor

- create `Rich Text Editor` package.
