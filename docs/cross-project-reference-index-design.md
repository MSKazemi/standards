# Cross-project reference index — identity and resolution design

**Status:** proposed design for [issue #7](https://github.com/MSKazemi/standards/issues/7), implementing the design portion of STD-X-01 in the [cross-project reuse matrix](../projects/cross-project-standards.md).  
**Study date:** 2026-12-08 (Europe/Rome). **Owner role:** catalogue maintainer; project owners review applicability.  
**Scope:** public reference identity, source preservation, read-only index and review workflow. No product implementation, standards adoption, legal interpretation, full-text normative assessment or compliance claim.

## 1. Decision and evidence baseline

Use a **version-aware relational index**, not a merged replacement catalogue. Keep original project entries and observation history; deduplicate discovery by document identity only. A single work may have several editions and project uses, and one grouped source entry may mention multiple works. Never turn relevance into adoption or a verified document into verified product behaviour.

Observed default branch `main` at [a2bd986fe9eb2b4671c91400706e8c53b57f04c3](https://github.com/MSKazemi/standards/tree/a2bd986fe9eb2b4671c91400706e8c53b57f04c3). The separate [draft PR #4](https://github.com/MSKazemi/standards/pull/4) at [1d45563051c369037f7e48e69c94daf801c03298](https://github.com/MSKazemi/standards/tree/1d45563051c369037f7e48e69c94daf801c03298) advances the Agent Movement audit and validator; it is **not merged** at observation. Do not mix the 150-observation draft with the 118-observation main baseline. The seven Agent Movement example records and their audit rows below were also inspected at that draft commit and agree with main.

| Input on main | Source entries | Git blob SHA | Existing key |
| --- | ---: | --- | --- |
| [Agent Movement CSV](../data/agent-movement-standards.csv) | 284 | `31e22b57810b1fa7945ffda1210b66a9e9b5ce78` | id |
| [KubeIntellect CSV](../data/kubeintellect-standards.csv) | 239 | `3a0051ee37f1512777dfbf77ab4346906c0f23b1` | id |
| [NovaFabric CSV](../data/novafabric-standards.csv) | 264 | `fa81cdb37357bf9b3221d9e3dbbed9383d7551b4` | id |
| [YazSes Markdown](../projects/yazses.md) | 98 | `942fa4cb9da42be3fa15f64f62bdff1f2ba8235c` | no persistent row ID |
| **Total** | **885** | | **not a distinct-work count** |

Read-back checks: parsed the CSVs and counted 284, 239 and 264 distinct first-column IDs respectively. Counted 98 linked Markdown table data rows across ten YazSes categories (8, 9, 13, 12, 10, 6, 11, 13, 9, 7). The [Agent Movement observation ledger](../data/agent-movement-source-audit.csv), blob `023f9f6ee518c4f3d17e671b1110e5c167ef66c3`, has 118 rows with distinct record IDs; it is evidence, not an additional inventory. 166 Agent Movement entries have no December observation on main. These are connector-readback checks, not execution of the repository's validator or local tests.

The [verification methodology](verification-methodology.md) and [adoption workflow](how-to-use-standards.md) remain authoritative for evidence and adoption semantics. Issue #5 tracks publisher audit; issue #6 tracks catalog CI; neither is replaced by this design.

## 2. Logical data model (proposed v1)

| Entity | Key and minimum fields | Rules |
| --- | --- | --- |
| source_entry | project_id, source_id/locator, input_ref, path, blob_sha, raw fields, row locator | One immutable source snapshot per input row; raw text and project-specific evidence retained. CSV local ID remains unchanged. |
| reference_work | work_key, issuer namespace, kind, official identifier, part or document component, display title | One document or software artifact identity, not a subject category. Publisher taxonomy is separate from project tier. |
| reference_edition | edition_key, work_key, edition discriminator, publication date/precision, evidence locator | Exact publication, draft revision, amendment or release. No edition entity for an unspecified version range. |
| resolution | source_key, disposition, reason_code, rule_id or review decision, snapshot | Exactly one disposition for every source entry; no silent drop or duplicate accounting. |
| reference_link | source_key, work_key, optional edition_key, relation, reported_version, match_basis | Many-to-many. A resolved single entry has one primary link; grouped entries may have reviewed member links, without counting one source row more than once. |
| observation | observation_id, source_key or work/edition target, observed_on, original evidence locator, publisher status, review scope, limitations, origin | Append-only dated assertions. Preserve original ledger fields and distinguish legacy source observations from new index identity checks. |
| identity_relation | from_key, relation, to_key, evidence, decision_id | Explicit alias, successor, amendment, equivalent adoption, part-of or family-member relation; never infer equivalence from these relations. |
| resolution_decision | decision_id, affected keys, old/new mapping, reason, evidence, reviewer role, reviewed_on, input_ref, rule_version | Append-only review history; proposed and approved decisions distinguishable. A superseding decision does not rewrite a prior snapshot. |

Project IDs for this index: `agent-movement`, `kubeintellect`, `novafabric`, `yazses`. For CSV entries use `<project>::<original-id>` (case-preserving). For YazSes v1 use a **snapshot-only** locator `yazses::md:<blob-sha>:L<1-based-line>` plus category, raw row and digest of exact UTF-8 row bytes (exclude line ending); this is not a permanent source ID. A later reviewed ID registry may allocate persistent IDs and explicitly map old locators. Do not use a title slug, row number alone or URL as a durable identity across revisions. Identical repeated rows must remain distinct source occurrences; flag them. Record input commit separately from blob so identical file content across commits can be recognized.

Logical cardinality:

```mermaid
erDiagram
  SOURCE_ENTRY ||--|| RESOLUTION : accounted_by
  SOURCE_ENTRY ||--o{ REFERENCE_LINK : describes
  REFERENCE_WORK ||--o{ REFERENCE_EDITION : has
  REFERENCE_WORK ||--o{ REFERENCE_LINK : referenced_by
  REFERENCE_EDITION o|--o{ REFERENCE_LINK : pins
  SOURCE_ENTRY ||--o{ OBSERVATION : retains
```

A publisher observation about a work/edition may also exist without a project source row. Observations must have a valid target; project source observations retain the original linkage. Alias relation within a project uses source keys, while cross-document relations use work/edition keys; record target type and validate referential integrity.

### 2.1 Identifier contract

Canonical syntax: `ref:<namespace>:<kind>:<document-id>`, edition `<work-key>@<edition-discriminator>`. Use lower-case ASCII for controlled namespace and kind tokens; use explicitly documented issuer-specific normalization of document IDs (no universal lowercasing of case-sensitive artifact names/tags). Percent-encode delimiters and non-ASCII in identifier segments using UTF-8, uppercase hex, once; canonicalize only by namespace rules. No whitespace, URL, title, source row ID, maturity/status or access date in the canonical identifier. Split ISO/IEC parts into distinct document IDs, e.g. `27034-1` and `27034-2`, not a family ID. Keep jointly issued ISO/IEC/IEEE namespaces distinct from ISO/IEC until a reviewed relationship exists.

| Reference kind | Example work key | Example exact-edition discriminator |
| --- | --- | --- |
| RFC | `ref:ietf:rfc:8693` | `pub-2020-01` (RFC number already fixes the document; month is the publication precision) |
| International standard | `ref:iso-iec:standard:42001` | `edition-2023` |
| W3C technical report | `ref:w3c:tr:prov-dm` | `rec-2013-04-30` |
| OCI specification | `ref:oci:spec:image` | `release-v1.1.1` |
| Internet-Draft | `ref:ietf:internet-draft:draft-example-topic` (synthetic) | `revision-03` |
| Software | `ref:github:software:example%2Ftool` (synthetic namespace/owner/repo) | `tag-v2.1.0` (case preserved) |
| EU legal instrument | `ref:eu:regulation:2016-679` | `original` or `consolidated-YYYY-MM-DD` (date actually identified) |

Illustrative legal ID is not a legal status or applicability claim. Include jurisdiction, instrument type and number/year (with official convention) in the work identity; a directive and regulation with matching numbers are distinct. Map CELEX/ELI identifiers as reviewed aliases, not guessed from a URL. An amending regulation has its own identity and an `amends` relation; a consolidated text is a version, not a new regulation. ISO amendments/corrigenda have their own identifier or explicit edition supplement discriminator with a relation to their base; never flatten into the unamended base. A numbered RFC and its Internet-Draft predecessor are separate works with publication/successor relation, not equal editions. A W3C WD/CR/REC may share a report work when publisher lineage supports it, but dated stage-specific editions remain distinct. A living page stays work-only unless a dated immutable revision or commit is documented. For code, record maintainer/repo, artifact (SDK/package if applicable), exact release and optionally commit; a monorepo release tag does not automatically identify an SDK version. OCI specification identity is different from any implementation release.

A family (e.g. ISO/IEC 27034 series, OCI v1.1 range) is a grouping or version constraint, not an exact edition. Record family/range as `reported_version` or an explicit family entity with member relations; never allocate fake exact releases. A publisher status (withdrawn, superseded, published) is a dated observation, not an identity-changing key. Freeze published canonical keys; correct wrong identity with a reviewed replacement/redirect and history. The final spelling and issuer registry are maintainer decisions, not an external standard.

## 3. Mapping and resolution rules

### Source adapters

| Project | Identity inputs | Preserve independently |
| --- | --- | --- |
| Agent Movement | name, latest_version, governing_body, primary_source_url; separate audit record_id, reference_checked, evidence_url, canonical_id | layer, movement_implication, notes, maturity, release_date, accessed, every original audit field |
| KubeIntellect | reference, kind, reported_edition, source_url, source_link_type | family, research_tier, component, rationale, verification_status, verified_at |
| NovaFabric | reference, class, official_or_maintainer_url, source_review_state | category, relevance, reason, product_docs_reported_status, applicability_decision, assurance, adoption/owner/code/test/evidence/decision refs and baseline_date |
| YazSes | linked reference label, URL, category, raw line (see snapshot locator) | relevance tier and applicability explanation; preserve Markdown link, not just label |

Do not treat Agent Movement historical `latest_version` as today's version, NovaFabric `Documented: works today` as publisher maturity or implementation evidence, KubeIntellect `reported_edition` as independently verified, or YazSes register-level review date as a per-row publisher access date.

### One disposition per original row

- `exact_edition`: a primary work + exact edition; a matching issuer-specific identifier and revision supported by a scoped identity decision/evidence. This is identity matching only.
- `work_only`: single identified work, no sufficiently supported exact edition. Reason `version_unspecified`, `version_family`, `living_reference` or `edition_conflict`.
- `grouped`: more than one explicit work or a series/range; reviewed member links if known; otherwise unresolved member reason. Never split the accounting unit.
- `unresolved`: cannot safely identify a work; mandatory reason such as `publisher_unconfirmed`, `ambiguous_identifier`, `group_needs_review`, `conflicting_evidence`, `unsupported_kind`. Candidate edges are separate and do not count as resolved.

An explicit alias is a relation/flag, not a fifth disposition: its source entry still resolves once (or remains unresolved). Do not combine source rows merely because they share a key. Maintain a separate evidence axis: `source_reported`, `publisher_metadata_checked`, `curator_reviewed_identity`, `unknown`; retain date, source and limitations. These labels concern reference identity/metadata, not requirements or conformance. A source may be edition-identified in this index while its original project status stays pending.

### Matching order (offline generator)

1. Parse known schemas; reject malformed headers/rows, duplicate local keys, orphan observations and unknown/changed Markdown table shapes rather than silently dropping data. Record input manifest.
2. Extract structured identifier and revision candidates with narrow, kind-specific rules; preserve raw text. Normalize recognized official URL variants as supporting evidence only; never strip arbitrary query/version data, follow redirects online in generation, or match solely on issuer hostname/URL/title similarity.
3. Apply version-controlled, evidence-linked curator decisions keyed to source content (exact source locator plus expected raw-row digest/identity fields). Stale/conflicting rules become review candidates, not silent remaps. Agent Movement's documented `canonical_id` alias is an explicit input; validate existence, no loops, same publisher identity and preserved source row.
4. Resolve only where evidence is sufficient at the asserted precision. Without an explicit decision or validated issuer-specific rule, emit candidate overlap edges and an unresolved reason, not an asserted exact match. Compare same issuer + document + part + revision type/value for exact identity. Scope differences do not disappear when identity matches.
5. Produce stable work/edition/links and overlap reports with reasons. Distinguish `same_edition`, `same_work_different_or_unknown_edition`, `related_family`, and `ambiguous_candidate`. Only the first is an exact-version overlap; no transitive merge through ambiguous edges. Show both source-row counts and distinct project counts; same-project alias does not inflate distinct-project count.
6. Review candidate edges in small batches; store source pointers, official evidence, reviewer/role, observed date, decision and rationale. Review decisions must be approved before adoption into the canonical resolver. Retain rejected candidates and uncertainty. No automatic delete, edition upgrade, external fetch or conformance inference.

## 4. Worked crosswalk (20 original rows; six work identities)

**Scope of review:** source rows manually reconciled from the pinned main snapshot. The six publisher identities below were checked in retrieved public publisher material on 2026-12-08; no assertion of the latest edition, full text review, legal applicability or product conformity. Publisher pages/release lists may be cached; record the date retrieved, not an invented publisher access date for historic rows. All mappings here are **proposed reviewed examples**, not approved machine rules; original verification and applicability statuses remain unchanged.

| Work key (prefix `ref:` omitted) | Exact publication candidate | Publisher evidence |
| --- | --- | --- |
| ietf:rfc:8693 | @pub-2020-01 | [RFC Editor 8693](https://www.rfc-editor.org/info/rfc8693/) — OAuth token exchange, January 2020, Proposed Standard |
| iso-iec:standard:42001 | @edition-2023 | [ISO catalogue](https://www.iso.org/standard/42001) — edition 1, published December 2023 |
| w3c:tr:prov-dm | @rec-2013-04-30 | [Dated W3C Recommendation](https://www.w3.org/TR/2013/REC-prov-dm-20130430/) |
| w3c:tr:prov-o | @rec-2013-04-30 | [Dated W3C Recommendation](https://www.w3.org/TR/2013/REC-prov-o-20130430/) |
| oci:spec:image | @release-v1.1.1 | [OCI maintainer releases](https://github.com/opencontainers/image-spec/releases) — v1.1.1 listed |
| oci:spec:runtime | @release-v1.3.0 | [OCI maintainer releases](https://github.com/opencontainers/runtime-spec/releases) — v1.3.0 listed |

Notation: AM = agent-movement; KI = kubeintellect; NF = novafabric; Y = yazses. The first column is a work shorthand matching the table above. Each row represents exactly one source entry. The edition result `exact` means the edition shown above matches the explicit source identifier/edition and publisher metadata in this design review; `work-only` leaves edition null. Neither upgrades source status.

| Work | Project / original ID or locator | Source edition or reported label | Proposed resolution | Reason / limitation |
| --- | --- | --- | --- | --- |
| RFC 8693 | AM / rfc8693 | RFC 8693 | exact | Canonical historical record and audit |
| RFC 8693 | AM / expanded-rfc-8693-oauth-token-exchange | RFC 8693 | exact | Explicit alias to rfc8693; retain row |
| RFC 8693 | KI / ki-rfc-8693-oauth-2-0-token-exchange | 8693 | exact | Immutable RFC number; original project review pending |
| RFC 8693 | NF / NF-STD-0238 | RFC 8693 | exact | Exact RFC number; product status Assess/not verified |
| ISO 42001 | AM / expanded-iso-iec-42001-2023-ai-management-systems | ISO/IEC 42001:2023 | exact | Metadata audit and publisher edition |
| ISO 42001 | KI / ki-iso-iec-42001 | 2023 | exact | Explicit edition; source search link remains unchecked in project |
| ISO 42001 | NF / NF-STD-0052 | ISO/IEC 42001:2023 | exact | Explicit label; missing legacy publisher link; no assurance promotion |
| ISO 42001 | Y / md:942fa4cb9da42be3fa15f64f62bdff1f2ba8235c:L102 | ISO/IEC 42001:2023 | exact | Snapshot locator only; governance tier and organizational scope preserved |
| PROV-DM | AM / expanded-w3c-prov-dm | Recommendation, 2013-04-30 | exact | Dated metadata and publisher report |
| PROV-DM | KI / ki-w3c-prov-dm | Recommendation | work-only | version_unspecified; maturity alone does not pin date |
| PROV-DM | NF / NF-STD-0038 | W3C PROV-DM | work-only | version_unspecified; no curated URL/edition |
| PROV-O | AM / expanded-w3c-prov-o | Recommendation, 2013-04-30 | exact | Dated metadata and publisher report |
| PROV-O | KI / ki-w3c-prov-o | Recommendation | work-only | version_unspecified |
| PROV-O | NF / NF-STD-0039 | W3C PROV-O | work-only | version_unspecified; experimental product label separate |
| OCI image | AM / oci-image | v1.1.1 | exact | Historical pin confirmed by maintainer release listing |
| OCI image | KI / ki-oci-image-specification | v1.1 family | work-only | version_family; not automatically v1.1.1 |
| OCI image | NF / NF-STD-0192 | unspecified | work-only | version_unspecified; Assess/not verified is not a version |
| OCI runtime | AM / oci-runtime | v1.3.0 | exact | Historical pin confirmed by maintainer release listing |
| OCI runtime | KI / ki-oci-runtime-specification | v1.3 family | work-only | version_family; not automatically v1.3.0 |
| OCI runtime | NF / NF-STD-0193 | unspecified | work-only | version_unspecified |

Accounting: 7 AM + 6 KI + 6 NF + 1 Y = 20 source rows; 12 exact-edition proposals + 8 work-only proposals = 20; six distinct work keys and six exact edition keys in this sample. There are two exact multi-project overlap groups (RFC 8693 and ISO/IEC 42001:2023); four further multi-project work overlaps that must not be reported as shared exact editions. One known within-project alias; no source rows removed. PROV-DM and PROV-O are related but different works; OCI image and runtime are different specifications. The targeted YazSes row scan found ISO/IEC 42001, not the other five labels; that is not proof of absence from scope. This is a manually reviewed sample, not the full generated index or an approved mapping of all 885 entries. The remaining 865 source rows are outside this sample, not evidence that they are ambiguous or unique.

## 5. Generator contract and verification gates

Recommended v1 output: a caller-selected output directory outside original input files (for tests, a temporary directory). Use fixed schema, UTF-8, LF, explicit CSV quoting, stable ASCII/code-point key ordering; no local absolute paths, current-clock timestamps, network fetch, random IDs or locale-sensitive sorting in generated bytes. Manifest records source commit/ref and per-input content digest (SHA-256 of exact bytes), resolver schema/rule version and deterministic counts. Source IDs remain strings. Empty optional values represented as null in JSON or empty field in CSV; never encode missing versions as latest. Use schema-versioned JSON for nested raw snapshots/evidence and CSV for human-filterable views.

| Proposed output | Content |
| --- | --- |
| manifest.json | input paths/commit/blob or SHA-256, rule/schema version, source counts by project and disposition, distinct works/editions, candidate/alias counts |
| source-entries.jsonl | full snapshot locator and raw fields, one per original row |
| works.csv / editions.csv | work_key; edition_key and work_key; metadata and evidence references |
| resolutions.csv / links.csv | one disposition per source; separately zero or more validated links, match basis, reason and decision |
| observations.jsonl / relations.csv | preserve dated evidence fields and explicit relationships; no mutation of the ledger |
| overlaps.csv / unresolved.csv | candidate vs reviewed identity overlaps, project counts, unknowns, reasons, source keys and evidence/decision links |

Machine checks: unique source/edition/work IDs; exactly one disposition per input; all foreign keys resolve; exact links point to an edition belonging to their work; work-only has null edition; unresolved has nonempty reason and no asserted links; grouped has member links or review reason; alias target exists and is not cyclic; raw payload and source locator preserved. Derived outputs must not overwrite inputs. Compare manifest counts with independently parsed source counts, not a hard-coded universal 885; use 885 only for the pinned baseline fixture. Overlap reports count distinct projects separately from rows and aliases. Do not discard unresolved entries in aggregate counts. Run twice on identical inputs and rules, compare byte-for-byte; verify original files unchanged before and after.

| Negative / regression case | Required result |
| --- | --- |
| Shared ISO catalogue/search URL, different identifiers | No exact match |
| Same number, different issuer or part | Distinct works |
| Internet-Draft vs RFC / WD vs REC | No exact-edition match |
| 2023 vs amended 2023 version, or different consolidated legal date | Distinct version identities |
| OCI v1.1 family vs v1.1.1; absent version | Work-only, not exact |
| PROV-DM vs PROV-O; OCI image vs runtime | Distinct works |
| Same immutable RFC with official URL spelling variants | Same identity only with validated identifier; preserve original URLs |
| Alias to missing row, loop, or incompatible identity | Fail validation |
| Duplicate project ID, malformed CSV, orphan ledger row | Fail loudly |
| One grouped row with several members | One disposition; separate member links |
| Unrecognized YazSes table syntax or duplicate row occurrence | Fail/flag explicitly; never lose a row |
| NovaFabric product status mistaken for publisher version or conformance | Reject promotion; original fields preserved |
| Stale curator mapping after source edit / conflicting decisions | Review candidate, no automatic remap |
| Changed order/locale/run time, zero unresolved or zero pending entries | Stable output for identical input; no-op mutation tests cannot pass vacuously |
| Full pinned input, then current HEAD | 885 at baseline; account for actual current counts without hard-coding |

## 6. Claude Code engineering handoff (one slice; proposed)

- Repo: public `MSKazemi/standards`; source [issue #7](https://github.com/MSKazemi/standards/issues/7); priority P2. No new milestone or deadline assumed.
- Base: review this design PR first; use current main including the approved design, and record actual SHA. The separate audit PR #4 may merge meanwhile. Run against both pinned design baseline and actual checked-out source data; do not revert newer audit work.
- Goal: build a read-only deterministic offline index generator and small approved/curated sample fixture, not a migration or a wholesale new standard verification campaign.
- Proposed allowed paths: new `tools/build-reference-index.mjs`, `tools/test-reference-index.mjs` (or repository-consistent equivalents), narrowly scoped new fixture/rules under `data/reference-index/`, and usage documentation. Reuse the existing dependency-free Node CSV parsing/validation approach; do not introduce a competing Agent Movement validator. Read repository instructions and workflows first. Do not edit original catalogues, audit ledger or product repositories. No CI changes until local checks pass and maintainer separately approves.
- Preconditions: maintainer accepts key grammar, source locator policy, disposition vocabulary and the sample's mapping decisions (or documents changes); review #4/#6 changes and existing checker. Unknown or grouped entries may remain unresolved with reasons, rather than fabricating identities.
- Proposed invocation (not implemented or run here): `node tools/build-reference-index.mjs --output <temporary-directory>`; `node tools/test-reference-index.mjs`; also run the existing `node tools/check-agent-movement-catalog.mjs` following its current usage. No new dependencies or remote publisher requests in generator/test.
- Acceptance: every source row counted exactly once; sample reproduces 20 dispositions after approval; six work keys, twelve exact and eight work-only proposals; explicit alias; publisher-review statuses unchanged; all negative cases in §5 have meaningful assertions; repeat generation byte-identical; baseline and actual HEAD inputs unchanged; report unresolved entries rather than force matches. Use temporary outputs and include command logs, manifest, example output, test failures/limitations, commit and input snapshot in draft PR.
- Deliverable: draft PR linked to #7, changed paths, tests and reproducible evidence, residual blockers and human decisions. No auto-merge, force push, publication of private data, automatic compliance/edition updates or close issue before maintainer review.

## 7. Review status and remaining work

**Design delivered:** identity grammar, logical schema, input accounting, version/alias/grouping policy, six publisher identity checks and a 20-entry example, proposed offline outputs and adversarial acceptance cases.  
**Not completed:** production generator, persistent YazSes IDs, exhaustive crosswalk for 885 entries, code/CI validation, full publisher/edition/applicability review, owner approval of this design. Existing issue #7 remains open.  
**Decisions required:** approve namespace/edition grammar and conservative work-only policy; accept snapshot-only YazSes locators in v1 versus a reviewed persistent ID registry; confirm sample mappings and planned generator output location. Prefer incremental curated decisions rather than automated fuzzy merging. No original data or existing project issue status is changed by this documentation slice. The next step is human design review, then the scoped implementation work above.  
