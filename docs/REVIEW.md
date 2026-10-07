# Review and verification

Date: 2026-10-07. A separate review pass inspected source attribution, formulas, numerical examples and code. Verification is not a certification that no future defects exist.

## Verified

- Historical source distinctions: Jaccard 1901 vs 1912 translation; Bray & Curtis 1957 original similarity and subsequent complement.
- Book editions and access depth: selected 1998 Legendre passages, Borcard author scripts/errata rather than inaccessible chapter prose, McCune open introduction.
- Eight synthetic test cases and 12,288 combinations of vector pairs and transformation modes: 216,517 assertions passed using an independent absolute-difference reference formula.
- Symmetry, 0–1 range, complements, shared-zero invariance, common scaling invariance, independent scaling after proportional transformation, binary Sørensen relationship, and invalid-input rejection.
- 59 DOM assertions: presets, transformations, added zero column, blank/negative input handling, reset, reveal controls, labels/anchors/assets and tiny-number display.
- JavaScript syntax checks passed. Source-relative static assets exist.

## Corrected during review

1. Binary-mode explanation previously attributed the difference to abundant species. It now identifies the different weighting of shared species and denominator, including original input that is already binary.
2. Tiny positive quantities could display as `0.000`, producing an apparent `0/0 = 1`. Formula decompositions now use scientific notation below 0.001; this is regression-tested.

## Explicitly not verified

Actual Chromium visual rendering / mobile overflow / physical keyboard focus operation could not be completed: browser startup was blocked by the execution sandbox's socket and mount initialization errors. Do not interpret DOM tests as a real browser layout pass. Responsive CSS and semantic controls are implemented but visual QA remains a known limitation. R package execution was not performed. Production URL verification uses deployment status, not a claim of independent visual review.

## Data and assets

All quantities are synthetic. No personal research records, uploaded reference screenshots, account details or private messages are in this repository. The AI-generated quadrat image is an original illustrative asset, not a literal depiction of the numerical datasets. Source PDFs and textbook scans are linked, not redistributed.

## Reproduce

Run `npm install` then `npm test`. Quantitative results are in `math-test-results.json`; DOM results are in `ui-test-results.json`. Tests do not require a backend or credentials.
