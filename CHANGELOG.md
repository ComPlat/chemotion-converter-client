## [0.16.3](https://github.com/ComPlat/chemotion-converter-client/compare/v0.16.2...v0.16.3)
* fixes:
  * Save button enabled after save, row suffix in header, updated Metadata Identifier UI, trailing features for multiline regex by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/181
  * TypeError: o.substring is not a function in updateRegex; add ErrorBoundary around the profile form by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/194
* chore:
  * Bump immutable from 5.1.5 to 5.1.9 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/175
  * Bump postcss from 8.5.12 to 8.5.26 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/178
  * Bump fast-uri from 3.1.3 to 3.1.7 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/183
  * Bump browserslist from 4.28.1 to 4.28.8 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/185
  * Bump postcss-selector-parser from 7.1.1 to 7.1.6 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/188
  * Bump source-map-js from 1.2.1 to 1.2.2 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/189
  * Bump compression from 1.8.1 to 1.8.2 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/190
  * Bump proxy-addr from 2.0.7 to 2.0.8 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/191
  * Bump shell-quote from 1.9.0 to 1.12.0 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/192
  * Bump launch-editor from 2.14.1 to 2.14.2 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/195
  * Bump cross-spawn from 7.0.6 to 7.1.2 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/196
  * Bump fast-uri from 3.1.7 to 3.1.9 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/197
  * Bump serialize-javascript from 7.0.6 to 7.1.4 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/198
  * Bump webpack-dev-middleware from 7.4.5 to 7.4.6 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/199
  * Bump brace-expansion from 1.1.12 to 1.1.22 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/200
  * Bump http-proxy-middleware from 2.0.10 to 2.0.12 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/201


## [0.16.2](https://github.com/ComPlat/chemotion-converter-client/compare/v0.16.2...v0.16.1)
* fixes:
  * scope scroll-lock CSS to the app root instead of body/main by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/173
* chore:
  * Bump webpack-dev-server from 5.2.5 to 5.2.6 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/172


## [0.16.1](https://github.com/ComPlat/chemotion-converter-client/compare/v0.16.1...v0.16.0)
* fixes:
  * guard profile save/create error handler against a missing error body by @PiTrem in https://github.com/ComPlat/chemotion-converter-client/pull/170
* chore:
  * Bump ws from 8.19.0 to 8.21.1 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/169
  * Bump websocket-driver from 0.7.4 to 0.7.5 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/171


## [0.16.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.16.0...v0.15.0)
* feat:
  * Ontologie selector by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/121
  * Feat: Replace column header by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/135
  * 149 introduce profile versioning and diff support by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/150
  * Reaction variation autofill by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/152
  * 155 make units for system defined inputs configurable in the converter by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/157
  * Ontology api call by @herrdivad in https://github.com/ComPlat/chemotion-converter-client/pull/98
  * Reintigrate into chemotion by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/156
* fixes:
  * Fix select in eln by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/123
  * 118 replace example file in profile by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/131
  * moved DATA TYPE to creatableHeaderOptions by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/132
  * 130 ontology object missing by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/134
  * 138 replace data file check identifier by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/139
  * fix: changed loop metadata select lookup to metadata by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/146
  * fixed error handling and added profile exists check by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/147
  * Fixed merge buf options by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/153
  * 151 performance degradation with many output tables generated in loops by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/154
* refactor:
  * Refactoring by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/129
  * Replace admin Context with Zustand store to cut re-renders by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/159
* chore:
  * Fixed Docu and .vmrc by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/126
  * Bump postcss from 8.5.8 to 8.5.12 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/148
  * Bump webpack-dev-server from 5.2.3 to 5.2.5 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/160
  * Bump @babel/core from 7.29.0 to 7.29.6 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/161
  * Bump shell-quote from 1.8.3 to 1.8.4 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/162
  * Bump launch-editor from 2.12.0 to 2.14.1 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/163
  * Bump serialize-javascript from 7.0.4 to 7.0.6 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/164
  * Bump http-proxy-middleware from 2.0.9 to 2.0.10 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/165
  * Bump @babel/plugin-transform-modules-systemjs from 7.29.0 to 7.29.7 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/166
  * Bump fast-uri from 3.1.0 to 3.1.3 by @dependabot in https://github.com/ComPlat/chemotion-converter-client/pull/167


## [0.15.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.15.0...v0.14.0)
* feat:
  * Input Fields for Software and devices by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/116
* fixes:
  * gui to slow if to many tables and add select for ntupels by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/103
  * Configured AgGrid by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/114
  * dropdown select default value by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/110
* build:
  * new devcontainer by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/112
* chore
  * Bump node-forge from 1.3.1 to 1.3.2 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/109
  * Bump lodash from 4.17.21 to 4.17.23 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/119


## [0.14.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.14.0...v0.13.0)

* feat:
  * column metadata calculation by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/81
  * regex generator by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/100 
  * default profiles in the git repository by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/94
  * add disable button to profile by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/95

* fixes:
  * current loop button unflexible by @headri in https://github.com/ComPlat/chemotion-converter-client/pull/86
  * missing scrollbar by @StarmanMartin in https://github.com/ComPlat/chemotion-converter-client/pull/104
  
* chore:
  * Bump webpack-dev-server from 4.15.2 to 5.2.1 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/96
  * Bump http-proxy-middleware from 2.0.7 to 2.0.9 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/90
  * Bump @babel/runtime from 7.25.6 to 7.27.0 by @dependabot[bot] in https://github.com/ComPlat/chemotion-converter-client/pull/91
  * backport v0.13.1 update by @PiTrem in https://github.com/ComPlat/chemotion-converter-client/pull/89

## [0.13.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.13.0...v0.12.0)

## [0.12.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.11.0...v0.12.0) (2024-09-25)

* chore: Update to bootstrap 5.3, react-bootstrap 2.10 (#67) ([af24306](https://github.com/ComPlat/chemotion-converter-client/commit/af24306)), closes [#67](https://github.com/ComPlat/chemotion-converter-client/issues/67)

## [0.11.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.10.0...v0.11.0) (2024-09-20)

* build: Add building bundle for use as an npm dependency ([3e641a5](https://github.com/ComPlat/chemotion-converter-client/commit/3e641a5))

## [0.10.0](https://github.com/ComPlat/chemotion-converter-client/compare/v0.9.0...v0.10.0) (2024-09-18)

* chore: Bump version
