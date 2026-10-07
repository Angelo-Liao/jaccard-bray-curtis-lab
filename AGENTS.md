# Project guidance

Keep visible prose in clear Taiwan Traditional Chinese. Preserve scientific definitions and source access disclosures. This is an educational static website, not a research-grade inference tool.

- Jaccard is binary presence/recorded absence. Do not silently change to quantitative Jaccard.
- Label similarity and dissimilarity separately. Nonnegative Bray–Curtis similarity equals 1 minus dissimilarity.
- Do not treat missing values as zero. Both-empty is intentionally undefined here; relative mode rejects any zero-total sample.
- Examples are synthetic, not user field data. Do not add private data, photos, credentials or conversation history.
- Maintain source ledger with editions, sections and actual reading depth. Do not imply unread textbook chapters were read.
- No source PDF redistribution. Illustrations are instructional, not species-identification evidence.
- Run npm test after changes; visually test desktop/mobile when a browser is available. Report limitations, do not label skipped checks as passed.
- Keep portable relative asset paths so the site can run locally or under a GitHub Pages subdirectory.
