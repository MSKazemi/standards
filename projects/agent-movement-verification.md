# Agent Movement standards inventory — verification and maintenance

**Updated:** 2026-12-04 (Europe/Rome). **Status:** partial publisher metadata audit and offline catalog consistency checks; **not** a standards conformance assessment.

## Evidence ledger

- [Source catalog](../data/agent-movement-standards.csv): 284 rows, 42 preserved historical records and 242 discovery records.
- [Browsable register](agent-movement.md): same records and source links.
- [Publisher metadata audit CSV](../data/agent-movement-source-audit.csv): 84 audit entries (8 historical, 76 discovery). Outcomes: reviewed_metadata=68; draft_metadata=14; alias=1; replaced_draft=1.
- [Start-here guide](agent-movement-start-here.md): three candidate evidence-gated work packets.

| Measure | Count |
| --- | ---: |
| Catalog records | 284 |
| Dated December metadata/alias reviews | 84 |
| Records without December audit observation | 200 |
| Discovery records reviewed | 76 / 242 |
| Discovery records individually unreviewed | 166 |
| Core-priority discovery records with a metadata observation | 58 / 58 |
| Known duplicate alias explicitly linked | 1 |

The audit records publisher metadata from retrieved official pages and indexed primary-source extracts; it does not assert every source was live, every normative clause read, or all amendments checked. Direct retrieval failures and cached snapshots are labeled in relevant notes. An empty access date for unreviewed discovery rows is deliberate. Do not bulk-fill it. A draft can remain useful prior art but must not be used as a final standard.

### Corrections

- Preserve all historical records and discovery IDs, even when updating a named edition.
- RFC 8693 expansion links to canonical `rfc8693`; do not present 284 rows as 284 unique standards.
- ISO/IEC TR 42106:2026 is a Technical Report; RFC 8785 is Informational; RFC 9700 is Best Current Practice. ISO/IEC TS 8200 and TS 42119-2 are Technical Specifications.
- Update OpenID Federation to 1.1; classify ISO/IEC 24970 and 42105 as under publication, FDIS 27091 as under development, 25059 as published with revision in progress.
- Mark former Verifiable Agent Conversation Records draft replaced by an individual vCon extension proposal; keep the old ID and successor link.
- Preserve differences between edition identifiers, adoption dates, publication dates and lifecycle transitions.
- **Core follow-up (2026-12-04):** the 26 previously pending Core discovery rows now have evidence records. Distinguish Internet Standards (RFC 8259, 3986, 9052, 9110), Proposed Standards and BCPs (RFC 8725, 9700); RFC 8446 is obsoleted by RFC 9846, with both linked and the original ID retained. JSON Schema 2020-12 is a project draft; CloudEvents core v1.0.2 has a recorded release.
- **Limited scope:** IEC 61508 is a series: only Part 1 edition 2 and a newer pre-release were observed; ISA/IEC 62443 was reviewed at family level. Neither is fully audited part-by-part. NIST publications and ACM policy are guidance/publication-policy references, while the AI Act and GDPR are legal instruments, not interoperability standards. For the AI Act, the observed EUR-Lex consolidation is dated 2026-07-27; no legal applicability conclusion is made.

## Repeatable checks

```sh
node tools/check-agent-movement-catalog.mjs
node tools/check-agent-movement-catalog.mjs --self-test
node tools/check-agent-movement-catalog.mjs --pending
```

The offline validator checks CSV parsing and width, unique IDs, exact source-name/link coverage, access-date/metadata-review consistency, audit referential integrity, alias targets, category counts and required README/guide links. Mutation tests reject malformed quoted CSV, duplicate IDs, wrong row width, missing Markdown rows, bad audit targets, self-aliases, falsely populated access dates and incorrect Markdown review labels. The deterministic pending queue partitions unreviewed records by priority. This checker never fetches a network URL or certifies a standard. The same validation functions were executed against the generated catalog in the connected review environment before commit. Hosted CI and a checkout-based CLI run are not established by this pass; the connected review executes the structural check logic and negative controls and verifies committed content. The new pending queue is computed from the current catalog and audit records rather than duplicated in a separate manually maintained file.

## Remaining work

- [x] Record publisher metadata observations for all 58 Core discovery entries (32 prior observations plus 26 in this pass). Scoped series, draft, successor, alias and legal records are not fully verified normative documents.
- [ ] Review remaining 200 records without a December observation: 34 historical, 114 Conditional discoveries, 52 Watch discoveries. Begin with historical agent protocols/identity/provenance, then Conditional and Watch entries. Use `--pending` to obtain the exact stable-ID queue; do not bulk-stamp access dates.
- [ ] Distinguish general landing pages from exact edition-specific links. Semantic duplicates beyond the known RFC 8693 alias remain possible; reconcile cross-project IDs without discarding history.
- [ ] Assess scoped requirements only after reading legitimate normative text; do not reproduce licensed standards in the repo.
- [ ] Map selected standards to explicit requirement, implementation boundary, test oracle and result. The public guide is a proposal, not implementation or research validation.
- [ ] Integrate with other project registers deliberately; open project PRs edit the shared README independently. Preserve all index entries after review/rebase.
- [ ] Obtain human editorial, rights/disclosure and scope review. No hosted CI, legal assessment, full rights audit or automatic merge is implied.

This public register contains standards metadata and newly written neutral descriptions, not private implementation, confidential source documents, unpublished experiments, credentials or sensitive issue discussions.
