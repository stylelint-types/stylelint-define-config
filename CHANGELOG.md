# [18.3.0](https://github.com/stylelint-types/stylelint-define-config/compare/v18.0.0...v18.3.0) (2026-12-25)

### Features

- added `except: ["with-alpha-component"]` to `color-function-alias-notation` ([9b2f0dc](https://github.com/stylelint-types/stylelint-define-config/commit/9b2f0dc3fbb9270b4d0b08bbaee2e445e5ccf462))
- update stylelint to `18.3.0` ([63a577d](https://github.com/stylelint-types/stylelint-define-config/commit/63a577d1de8c9cbd97e48665590e36a9456e17c7))

# [18.0.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.15.0...v18.0.0) (2026-11-08)

### Bug Fixes

- restore `ignoreFunctions` arrays for `length-zero-no-unit` ([#4](https://github.com/stylelint-types/stylelint-define-config/issues/4)) ([904fac1](https://github.com/stylelint-types/stylelint-define-config/commit/904fac15d1ec18559505cb4846465e5af6d4dfc0))

### Features

- add `at-charset-rule-no-invalid` rule ([23b7aa4](https://github.com/stylelint-types/stylelint-define-config/commit/23b7aa496b19746ad99e9662245f254dc9488a82))
- add `declaration-property-custom-property-allowed-list` rule ([3220467](https://github.com/stylelint-types/stylelint-define-config/commit/32204670908a03913bb691262970518d7e2e7a5a))
- add `value-no-invalid` rule ([037a0bb](https://github.com/stylelint-types/stylelint-define-config/commit/037a0bb23f3bccfcc7c2000140fe8e7b7c9552be))
- add `value-type-custom-property-required-list` experimental rule ([5db2f33](https://github.com/stylelint-types/stylelint-define-config/commit/5db2f335b8ef68607c1583b1e10f91b5ab2cbdfa))
- Add types for new Stylelint 18 rules ([#5](https://github.com/stylelint-types/stylelint-define-config/issues/5)) ([0ded456](https://github.com/stylelint-types/stylelint-define-config/commit/0ded456f3f234ec5685d5063437e963e45a8593e))
- change `function-no-unknown` to use the CSSTree Syntax Reference for known functions and to ignore vendor-prefixed functions ([e4492d0](https://github.com/stylelint-types/stylelint-define-config/commit/e4492d0e472ddfdd5f21f387e0254ebaa6e6e69b))
- remove `*syntax` options from `declaration-property-value-no-unknown` ([06b192e](https://github.com/stylelint-types/stylelint-define-config/commit/06b192e2b4303318671020ccb7d8d298b82ee280))
- remove `declaration-block-single-line-max-declarations` rule ([f78c4ba](https://github.com/stylelint-types/stylelint-define-config/commit/f78c4ba30fc05b5ddf2c50af4a0873c6a8bfd484))
- remove `ignoreSelectors` option from `selector-max-specificity` ([8550557](https://github.com/stylelint-types/stylelint-define-config/commit/85505578b83410ff59fa86ade8bea160f52c6f84))
- stable support for `processors` and `referenceFiles` configuration ([43e33f8](https://github.com/stylelint-types/stylelint-define-config/commit/43e33f8b0f397feb62e9dda598c04622dc573ab3))
- update stylelint to `v18` ([6c4e811](https://github.com/stylelint-types/stylelint-define-config/commit/6c4e811a15308646ca8025365974c920c986c1f7))

# [17.15.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.14.0...v17.15.0) (2026-09-07)

### Features

- add `ignoreFunctions: []` to `color-named` and `color-no-hex` ([b04d7d9](https://github.com/stylelint-types/stylelint-define-config/commit/b04d7d99717a41ad0a2af08668cb342a5fa330ff))
- add `selector-no-unmatchable` rule ([b42772b](https://github.com/stylelint-types/stylelint-define-config/commit/b42772bb02d5737990852984be4503e085788607))

# [17.14.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.11.0...v17.14.0) (2026-07-24)

# [17.11.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.10.0...v17.11.0) (2026-05-07)

### Features

- update stylelint to `17.11.0` ([1fb73e3](https://github.com/stylelint-types/stylelint-define-config/commit/1fb73e380ec54a2ce6017e35ddad8ddca88e4bef))

# [17.10.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.9.0...v17.10.0) (2026-05-03)

### Bug Fixes

- incorrect type for `languageOptions`, close [#2](https://github.com/stylelint-types/stylelint-define-config/issues/2) ([#3](https://github.com/stylelint-types/stylelint-define-config/issues/3)) ([12c0e79](https://github.com/stylelint-types/stylelint-define-config/commit/12c0e795771384dbc0e38fc6e9ef67948d27d5f1))

### Features

- add `selector-no-invalid` rule ([204462b](https://github.com/stylelint-types/stylelint-define-config/commit/204462b7f514a864b12226149283ea8660ab6b6d))
- add `unit-layout-mappings` rule ([abbdcce](https://github.com/stylelint-types/stylelint-define-config/commit/abbdcce73e0903872b904c0c553f38e04401edde))
- add `value-keyword-layout-mappings` rule ([bfa33c5](https://github.com/stylelint-types/stylelint-define-config/commit/bfa33c5e66aa1522860f98e9eaf95a4fa34f6b4c))
- update stylelint to `17.10.0` ([472ac61](https://github.com/stylelint-types/stylelint-define-config/commit/472ac6173c491ce8e563d2753431ddf4e5f48aab))

# [17.9.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.8.0...v17.9.0) (2026-04-26)

### Features

- add `maxWarnings` to configuration object ([11023be](https://github.com/stylelint-types/stylelint-define-config/commit/11023be730f7d62559f2aec9def5802a5a15d757))
- add experimental `referenceFiles` to configuration object ([df371c9](https://github.com/stylelint-types/stylelint-define-config/commit/df371c90f330f5f015e05422f89a1a24e73c5281))
- update stylelint to `17.9.0` ([d62725d](https://github.com/stylelint-types/stylelint-define-config/commit/d62725d83211e1bc875891007c653141f784129b))

# [17.8.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.6.0...v17.8.0) (2026-04-21)

### Features

- added `languageOptions.directionality` configuration property ([9ca4037](https://github.com/stylelint-types/stylelint-define-config/commit/9ca403763daf02f9416fc093365b22242bd9ce01))
- added `property-layout-mappings` rule ([1f76d65](https://github.com/stylelint-types/stylelint-define-config/commit/1f76d658d814dc096d5deeafafcc80ffd51b30de))
- added `relative-selector-nesting-notation` rule ([6f4ea6d](https://github.com/stylelint-types/stylelint-define-config/commit/6f4ea6dc9d92e7ef18fe9c216f1947a2f00d47fd))
- added `selector-no-deprecated` rule ([1164da7](https://github.com/stylelint-types/stylelint-define-config/commit/1164da74f9af7f4dd8f57fc76edd2cb8b9f4493d))

# [17.6.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.5.0...v17.6.0) (2026-04-21)

### Features

- added support for extending units to `languageOptions` ([0286dd2](https://github.com/stylelint-types/stylelint-define-config/commit/0286dd2bb5a62a62d6a935e1da59c0a9038f2291))

# [17.5.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.2.0...v17.5.0) (2026-03-20)

### Features

- added `ignoreAtRules: []` to `at-rule-no-vendor-prefix` ([b108b32](https://github.com/stylelint-types/stylelint-define-config/commit/b108b32aa79fffc49cc9743d51c76b21c32e0443))
- added `ignoreMediaFeatureNames: []` to `media-feature-name-no-vendor-prefix` ([44b0dac](https://github.com/stylelint-types/stylelint-define-config/commit/44b0dacd365860070be01de1174687563986b151))
- added `ignoreMediaFeatureNameValues: {}` to `media-feature-name-value-no-unknown` ([f47b95e](https://github.com/stylelint-types/stylelint-define-config/commit/f47b95e1bf978916734c1d92c0287ae533c58224))
- deprecated `*syntax` options from `declaration-property-value-no-unknown` ([264493a](https://github.com/stylelint-types/stylelint-define-config/commit/264493a39aa90c1aa033f654d1cac04e4b50b01e))

# [17.2.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.1.0...v17.2.0) (2026-02-13)

### Features

- bump stylelint to `17.2.0` ([b9f2dca](https://github.com/stylelint-types/stylelint-define-config/commit/b9f2dca699980e5834160b74c6b924dee36de5d1))

# [17.1.0](https://github.com/stylelint-types/stylelint-define-config/compare/v17.0.0...v17.1.0) (2026-01-30)

### Features

- add `display-notation` rule ([99ffbb7](https://github.com/stylelint-types/stylelint-define-config/commit/99ffbb7e15acd4fde2c328f3fbc11b66b29fa7e8))

# [17.0.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.26.0...v17.0.0) (2026-01-16)

### Features

- support stylelint v17 ([35fb59b](https://github.com/stylelint-types/stylelint-define-config/commit/35fb59bb99f6cfcb2b1faf5979dfed44aa82e33e))

# [16.26.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.24.0...v16.26.0) (2025-11-28)

### Features

- add `ignoreAtRules: []` to `no-invalid-position-declaration` ([11523c3](https://github.com/stylelint-types/stylelint-define-config/commit/11523c3e6e24ec7ba1a928ef7a2574df43d9734d))
- update stylelint to `16.26.0` ([43f2eb8](https://github.com/stylelint-types/stylelint-define-config/commit/43f2eb82d6b4ded7761ce06255cdf67d28df40fd))

# [16.24.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.23.0...v16.24.0) (2025-09-09)

### Features

- add `rule-nesting-at-rule-required-list` rule ([337ec5f](https://github.com/stylelint-types/stylelint-define-config/commit/337ec5f3446d11dc6f8e595062ed0e8b697889e3))
- update stylelint to `16.24.0` ([13f109c](https://github.com/stylelint-types/stylelint-define-config/commit/13f109ce86e6bb1a5da724f3f27832548e403386))

# [16.23.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.22.0...v16.23.0) (2025-09-09)

### Features

- add `block-no-redundant-nested-style-rules` rule ([12f6fd6](https://github.com/stylelint-types/stylelint-define-config/commit/12f6fd625e4def1d0f27dbc3fa90a92d9251bbdc))
- add `except: ["exact-value"]` to `media-feature-range-notation` ([d07d7f0](https://github.com/stylelint-types/stylelint-define-config/commit/d07d7f0b7be344254054e015cd31c10e5986ab19))
- add `media-type-no-deprecated` rule ([ab2ca61](https://github.com/stylelint-types/stylelint-define-config/commit/ab2ca61db6995ccd46ebeb6dfeca8f0d34326eb2))
- add `nesting-selector-no-missing-scoping-root` rule ([c3bdb5d](https://github.com/stylelint-types/stylelint-define-config/commit/c3bdb5db3da40e5e288c760a13ef50d8dd62918a))
- add `no-invalid-position-declaration` rule ([5579b0f](https://github.com/stylelint-types/stylelint-define-config/commit/5579b0f8fae38909d48861f7cc105c57b1c0e877))
- add `property-no-deprecated` rule ([e8dc7de](https://github.com/stylelint-types/stylelint-define-config/commit/e8dc7de11292c42b4b9529d76f244941961a255d))

### Performance Improvements

- update stylelint to `16.23.0` ([438e145](https://github.com/stylelint-types/stylelint-define-config/commit/438e145577d319d47b1df12764441292b6dd0d3f))

# [16.22.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.21.0...v16.22.0) (2025-07-24)

### Features

- add `no-descending-specificity` report message includes line number of the anchoring selector ([69c102e](https://github.com/stylelint-types/stylelint-define-config/commit/69c102e35f021de9bdacb8108dbfc3d55a45b638))
- update stylelint to `16.22.0` ([ffa832d](https://github.com/stylelint-types/stylelint-define-config/commit/ffa832d8cc666f08c1e9c2d4f5af68cce829f924))

# [16.21.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.19.0...v16.21.0) (2025-06-22)

### Features

- add `ignore: ["after-custom-property"]` to `custom-property-empty-line-before` ([0363113](https://github.com/stylelint-types/stylelint-define-config/commit/0363113cb70e181520d3d99e6eb030f8f707abf0))
- update stylelint to `16.21.0` ([3e5ffba](https://github.com/stylelint-types/stylelint-define-config/commit/3e5ffbabec3cf60d90dd089417482bf443b25221))

# [16.19.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.18.0...v16.19.0) (2025-04-25)

### Features

- add `exceptWithoutPropertyFallback: []` to `function-allowed-list` ([a816c4b](https://github.com/stylelint-types/stylelint-define-config/commit/a816c4ba3a6debb8bb7bb86b0ef30a150542b8a1))
- add `ignore: ["four-into-three-edge-values"]` to `shorthand-property-no-redundant-values` ([de71c9a](https://github.com/stylelint-types/stylelint-define-config/commit/de71c9a8140e398d518d3d148f5318bf69813e7b))
- update stylelint to `18.19.0` ([7ffa2ab](https://github.com/stylelint-types/stylelint-define-config/commit/7ffa2ab9530c41237f78c07cf1f4b1d3052b372d))

# [16.18.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.17.0...v16.18.0) (2025-04-17)

### Features

- add `color-function-alias-notation` rule ([d6a4885](https://github.com/stylelint-types/stylelint-define-config/commit/d6a4885722a688a52b2509eb35b76df25a6aa80c))
- add `container-name-pattern` rule ([b4bb5e1](https://github.com/stylelint-types/stylelint-define-config/commit/b4bb5e10d1945bc28bb9d0c058ffd7442be66d6a))
- bump `stylelint` to `16.18.0` ([1dc3038](https://github.com/stylelint-types/stylelint-define-config/commit/1dc3038e480857d5b6e5aa9c22345e4da409e236))

# [16.17.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.15.0...v16.17.0) (2025-04-05)

### Bug Fixes

- lint fix ([d788b36](https://github.com/stylelint-types/stylelint-define-config/commit/d788b369e8698a1ef9048b36379ab97863c077ba))

### Features

- add `ignorePreludeOfAtRules: []` to `length-zero-no-unit` ([a73ff8c](https://github.com/stylelint-types/stylelint-define-config/commit/a73ff8c553f5f6dfe0a7e21024e973398b499539))
- add `layer-name-pattern` rule ([ef8984d](https://github.com/stylelint-types/stylelint-define-config/commit/ef8984dbf38d818c29d5dfdda5fcb150d24e0f2e))
- bump `stylelint` to `16.17.0` ([830ad1b](https://github.com/stylelint-types/stylelint-define-config/commit/830ad1b91a5af101d38999120efef9335fe4c18c))

# [16.15.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.14.1...v16.15.0) (2025-03-02)

### Features

- add `languageOptions` configuration property ([3b6204f](https://github.com/stylelint-types/stylelint-define-config/commit/3b6204f207f9f6bd548e0eb0f9de3a5bd39087a1))
- add `syntax-string-no-invalid` rule ([629221e](https://github.com/stylelint-types/stylelint-define-config/commit/629221e8080ec3a9b2eae9a6e7c2612a1073fe02))
- regex support to `ignoreAtRules` option of `at-rule-empty-line-before` ([8e0592d](https://github.com/stylelint-types/stylelint-define-config/commit/8e0592d372e67ed6f92d07281d81f0426ff07cc3))
- update stylelint to `16.15.0` ([bba7988](https://github.com/stylelint-types/stylelint-define-config/commit/bba7988a3eb0a0a545c12ba5cf0819e60d798737))

## [16.14.1](https://github.com/stylelint-types/stylelint-define-config/compare/v16.14.0...v16.14.1) (2025-01-30)

### Bug Fixes

- replace `StandardPropertiesMap` to `KebabCaseStandardPropertiesMap`, close [#1](https://github.com/stylelint-types/stylelint-define-config/issues/1) ([962efb7](https://github.com/stylelint-types/stylelint-define-config/commit/962efb75c2621b0f9f3b816e0b1c19518d3422c3))

# [16.14.0](https://github.com/stylelint-types/stylelint-define-config/compare/v16.13.0...v16.14.0) (2025-01-26)

### Features

- add replaced text and corresponding range to `Warning` type ([1790682](https://github.com/stylelint-types/stylelint-define-config/commit/17906821ccfa91a613ab04391501ae3ff71f1c6a))
- bump stylelint to `16.14.0` ([660ed15](https://github.com/stylelint-types/stylelint-define-config/commit/660ed15650c2b6fc9a8b8931e2c79090732f4e49))

# [16.13.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.8.1...v16.13.0) (2025-01-20)

### Features

- add `"ignore": ["at-rule-preludes", "declaration-values"]` to `string-no-newline` ([3d26b39](https://github.com/stylelint-types/stylelint-define-config/commit/3d26b39752ff6feb28f551fbbcff932b99df9e1a))
- add `at-rule-descriptor-no-unknown` rule ([5dd4057](https://github.com/stylelint-types/stylelint-define-config/commit/5dd4057ae8b3b2e493e9f0399e5b0ecdad3af2a2))
- add `at-rule-descriptor-value-no-unknown` rule ([df276d1](https://github.com/stylelint-types/stylelint-define-config/commit/df276d14ffb4f1721ac4da5916b2825a470aec89))
- add `at-rule-no-deprecated` rule ([4b5c52c](https://github.com/stylelint-types/stylelint-define-config/commit/4b5c52c7657a75f621eece9d729d693df23c8233))
- add `at-rule-prelude-no-invalid` rule ([4208f2d](https://github.com/stylelint-types/stylelint-define-config/commit/4208f2d93b123a4994237d4cb4162984c678bf24))
- add `declaration-property-value-keyword-no-deprecated` rule ([84e1997](https://github.com/stylelint-types/stylelint-define-config/commit/84e199782eb3681b5126df516bcb529153a2eaab))
- add `lax` / `strict` values to the `fix` Node.js API option and CLI flag ([4a86a60](https://github.com/stylelint-types/stylelint-define-config/commit/4a86a608428fcd8646c241d136b938675c824b2d))
- bump stylelint to `16.13.0` ([18d6d83](https://github.com/stylelint-types/stylelint-define-config/commit/18d6d83df0af54fb0dabbc2fa816f5fb1a01a7fc))

### Performance Improvements

- update some rules `messageArgs` ([cdec711](https://github.com/stylelint-types/stylelint-define-config/commit/cdec71113b24fbcdb393b2a85058c1f79f56a653))

## [1.8.1](https://github.com/stylelint-types/stylelint-define-config/compare/v1.8.0...v1.8.1) (2024-12-15)

### Features

- bump `stylelint` to `16.12.0` ([fae3ba4](https://github.com/stylelint-types/stylelint-define-config/commit/fae3ba42750c4fedf0b2d3ed221021366856145c))

# [1.8.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.7.0...v1.8.0) (2024-11-30)

### Features

- add `ignoreFunctions: []` to `media-query-no-invalid` ([cca29af](https://github.com/stylelint-types/stylelint-define-config/commit/cca29af8434e528173e3fbc71b7c5f1e913ac8ca))
- add `name` configuration property under `overrides` ([a9e93b1](https://github.com/stylelint-types/stylelint-define-config/commit/a9e93b148dd03eeee3df4b8e61c259bab96fa9d5))
- add `reportUnscopedDisables` option ([fe45ded](https://github.com/stylelint-types/stylelint-define-config/commit/fe45ded8059661099b3d18cacb512385f76f01fb))
- update `stylelint` to `16.11.0` ([b138f97](https://github.com/stylelint-types/stylelint-define-config/commit/b138f97c2eff5c04bd92af81df0c7e56719926a4))

# [1.7.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.6.0...v1.7.0) (2024-10-29)

### Features

- add `formatter` configuration property ([4d9584b](https://github.com/stylelint-types/stylelint-define-config/commit/4d9584b514b8ad3417f83db78243a3d4483dd1f2))
- add support for `string | RegExp` to `ignoreValues` option of `value-no-vendor-prefix` ([c0ed9fc](https://github.com/stylelint-types/stylelint-define-config/commit/c0ed9fc11d6a20b4ea32f9869dfc115dc0cf60db))
- add support for `string` to `ignoreLonghands` option of `declaration-block-no-redundant-longhand-properties` ([c975bf4](https://github.com/stylelint-types/stylelint-define-config/commit/c975bf4b188adcf5773041369de8937e0ad14637))
- update stylelint to `16.10.0` ([0ab1ac4](https://github.com/stylelint-types/stylelint-define-config/commit/0ab1ac452d11b0da060c184b20e0ea340a1067f6))

# [1.6.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.5.0...v1.6.0) (2024-08-18)

### Features

- add `url` secondary option ([5d0c69f](https://github.com/stylelint-types/stylelint-define-config/commit/5d0c69f8f338e8fd2deb58348047dd362923f4c5))
- update stylelint to `v16.8.x` ([61de38c](https://github.com/stylelint-types/stylelint-define-config/commit/61de38c52e28099c87e015d5824a41c8cc2ec900))

# [1.5.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.4.0...v1.5.0) (2024-5-3)

### Features

- regex support to `ignoreValues` for `value-no-vendor-prefix` ([d9b079e](https://github.com/stylelint-types/stylelint-define-config/commit/d9b079e1c6047a464c8017644e878209e602a3de))

# [1.4.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.3.0...v1.4.0) (2024-4-28)

### Features

- add `ignore: ["keyframe-selectors"]` to `rule-selector-property-disallowed-list` ([47ee8f6](https://github.com/stylelint-types/stylelint-define-config/commit/47ee8f61ed60e2f78c6b8f28901bf1d2c28f2d05))
- add `ignoreLonghands: []` to `declaration-block-no-redundant-longhand-properties` ([94a2924](https://github.com/stylelint-types/stylelint-define-config/commit/94a292409ecd9ff979f89c9c8fb31d83560a886b))
- add `no-unknown-custom-media` ([b78279f](https://github.com/stylelint-types/stylelint-define-config/commit/b78279fe272045a1fb52d4623b3c1b5a44095009))

# [1.3.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.2.0...v1.3.0) (2024-4-9)

### Features

- add `ignoreSelectors: []` to `selector-max-compound-selectors` ([82a1148](https://github.com/stylelint-types/stylelint-define-config/commit/82a1148892c7dc5d03363ea5278e3aabe5352b0a))

### Performance Improvements

- update `stylelint` to `v16.3.1` ([944cede](https://github.com/stylelint-types/stylelint-define-config/commit/944cedea04b14c0a8e32df16d3010be1255ea9e9))

# [1.2.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.1.0...v1.2.0) (2024-2-20)

### Features

- ` ignore: ["keyframe-selectors"]` to `selector-disallowed-list` ([62c8a1f](https://github.com/stylelint-types/stylelint-define-config/commit/62c8a1f68dc9f53b1f05942525ae60193a345dc7))
- `checkContextFunctionalPseudoClasses: []` to `selector-max-id` ([775da81](https://github.com/stylelint-types/stylelint-define-config/commit/775da81bd54a64ee5356287c540d4f8f1df62c0d))
- `media-query-no-invalid` specific problem messages ([c7cabbf](https://github.com/stylelint-types/stylelint-define-config/commit/c7cabbf287ec19bd3cc862fecc33536d9b92d054))
- add `KebabCaseStandardPropertiesMap` type ([eb32e76](https://github.com/stylelint-types/stylelint-define-config/commit/eb32e76a8adc02187bb9901666abad602cb8b1f8))
- add `lightness-notation` rule ([22992bb](https://github.com/stylelint-types/stylelint-define-config/commit/22992bb541b60e7db61fea20ab8215934f0bb302))
- add viewport unit types ([4b844cc](https://github.com/stylelint-types/stylelint-define-config/commit/4b844cc451f7266578fc51d9516d663cfc6bebf7))
- rename `@stylistic/stylelint-plugin` ([5c80fb7](https://github.com/stylelint-types/stylelint-define-config/commit/5c80fb7a533dde7eb9e967d3ecc905b832028b07))

### Performance Improvements

- bump non-major deps to latest ([60fccd1](https://github.com/stylelint-types/stylelint-define-config/commit/60fccd1abd32e7f6690582704eb0136bede5a32e))

# [1.1.0](https://github.com/stylelint-types/stylelint-define-config/compare/v1.0.2...v1.1.0) (2023-12-16)

### Features

- add rule desc ([afb544e](https://github.com/stylelint-types/stylelint-define-config/commit/afb544e94f9d04fd4c1ba647a65b58729827b71b))

## [1.0.2](https://github.com/stylelint-types/stylelint-define-config/compare/v1.0.1...v1.0.2) (2023-12-15)

### Performance Improvements

- export Rules types ([9be13fa](https://github.com/stylelint-types/stylelint-define-config/commit/9be13fae6912456b5af3f5cf865b98040303848a))

## [1.0.1](https://github.com/stylelint-types/stylelint-define-config/compare/v1.0.0...v1.0.1) (2023-12-12)

### Performance Improvements

- update `RuleConfig` ([484b6bd](https://github.com/stylelint-types/stylelint-define-config/commit/484b6bd4b72319a012cd50e6d6be8192559ee863))

# 1.0.0 (2023-12-11)

### Features

- add `alpha-value-notation` rule ([249d57e](https://github.com/stylelint-types/stylelint-define-config/commit/249d57e50ae1e99528408db8952d552ab4c1580b))
- add `CustomSyntax` ([053eef1](https://github.com/stylelint-types/stylelint-define-config/commit/053eef1e4bc3d795a71542de0589d43aa0d2f56b))
- add `defineConfig` ([9be8471](https://github.com/stylelint-types/stylelint-define-config/commit/9be8471e63b4f67f0aac64518f8ec2d55160c195))
- add `extends` types ([c712bf4](https://github.com/stylelint-types/stylelint-define-config/commit/c712bf47d36a3f746fa89c3ad6d1909af8471852))
- add `LiteralUnion` types ([74dcca3](https://github.com/stylelint-types/stylelint-define-config/commit/74dcca3172bc35e61bba0da779be70fa7f420c20))
- add `media` types ([a9a9284](https://github.com/stylelint-types/stylelint-define-config/commit/a9a9284fcf4061304617bea70fbf35a779a2db53))
- add `plugins` types ([f106ded](https://github.com/stylelint-types/stylelint-define-config/commit/f106ded60f9fa4dada3e3d65423c6a9c09bb4592))
- add `StylelintConfig` ([4835c57](https://github.com/stylelint-types/stylelint-define-config/commit/4835c573973e70625ecf7ef78a53099450c6a58c))
- add `unit` type ([da19aac](https://github.com/stylelint-types/stylelint-define-config/commit/da19aac7fef6e54d492802e1dedb838dcd28f19b))
- add `utils` ([ff621ca](https://github.com/stylelint-types/stylelint-define-config/commit/ff621ca9d122a8dcb7ae61fd3621227a8cf8b943))
- add 50+ rules ([0541989](https://github.com/stylelint-types/stylelint-define-config/commit/0541989b7c4b6319255e6fbeeed1bf97c6535016))
- add 70+ rules ([ffca7ce](https://github.com/stylelint-types/stylelint-define-config/commit/ffca7ce0a6baea5d898a76df6adb35bd87e78523))
- add at-rule types ([ee61f6e](https://github.com/stylelint-types/stylelint-define-config/commit/ee61f6e8a11b41df2faf66835988109816c66683))
- add css `function` types ([aad45e6](https://github.com/stylelint-types/stylelint-define-config/commit/aad45e67120e551805c6f304f08fe8e39142cfe5))
- add css `property` types ([bef297c](https://github.com/stylelint-types/stylelint-define-config/commit/bef297c5202ea917f2457adcd45cbad617218d50))
- add entry files ([f96169e](https://github.com/stylelint-types/stylelint-define-config/commit/f96169e54bbfc185188eeb4918f070a50b8f5ec9))
- add rule-config ([2ff553f](https://github.com/stylelint-types/stylelint-define-config/commit/2ff553f345e383a17ea879b6097aaa80cfaa28ff))
- add rules jsdoc ([27b9482](https://github.com/stylelint-types/stylelint-define-config/commit/27b9482f333b1346cc76413bfbba86356b093119))
- add selector type ([96ed4db](https://github.com/stylelint-types/stylelint-define-config/commit/96ed4db5e7016007a5441fad1dd9c1f69df798a9))
- export all rules options ([0ee1971](https://github.com/stylelint-types/stylelint-define-config/commit/0ee1971900899cd5d3cd2fbdf992ba7b789a2c81))
- support `CustomRuleOptions` ([9db75db](https://github.com/stylelint-types/stylelint-define-config/commit/9db75db28ef732fe6e4c1008bc4b182a1c320c57))
- update `alpha-value-notation` rule ([a1d5f5a](https://github.com/stylelint-types/stylelint-define-config/commit/a1d5f5a8a7079fb5e2c114df02d1e39c206277fc))
