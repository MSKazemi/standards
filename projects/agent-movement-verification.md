# Agent Movement standards inventory — verification and maintenance

**Updated:** 2026-12-08 (Europe/Rome). **Status:** partial publisher metadata audit and offline catalog consistency checks; **not** a standards conformance assessment.

## Evidence ledger

- [Source catalog](../data/agent-movement-standards.csv): 284 rows, 42 preserved historical records and 242 discovery records.
- [Browsable register](agent-movement.md): same records and source links.
- [Publisher metadata audit CSV](../data/agent-movement-source-audit.csv): 184 audit entries (42 historical, 142 discovery). Outcomes: reviewed_metadata=162; draft_metadata=20; alias=1; replaced_draft=1.
- [Start-here guide](agent-movement-start-here.md): three candidate evidence-gated work packets.

| Measure | Count |
| --- | ---: |
| Catalog records | 284 |
| Dated December metadata/alias reviews | 184 |
| Records without December audit observation | 100 |
| Historical records with metadata observation | 42 / 42 |
| Discovery records reviewed | 142 / 242 |
| Discovery records individually unreviewed | 100 |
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

- **Historical follow-up (2026-12-04):** all 34 previously pending historical rows have dated observations. Release tags and project publications have been rechecked at the scope stated in each audit record. The original 42 CSV rows remain unchanged; the historical table now includes an explicit observation column.
- **Still limited:** living specifications without version metadata, cached IETF/W3C pages, grouped receipts/draft record (Mih component not refreshed), CRIU tag versus release, AG-UI monorepo versus SDK, and KEP milestones versus actually implemented feature gates. Coverage of a record is not exhaustive verification of every referenced document.

- **Conditional security follow-up (2026-12-04):** 32 additional observations across security, identity, data contracts, provenance and supply chain. RFC 9053/9180/9334 are Informational and RFC 9162 Experimental; record update relationships, not unsupported claims of current algorithm or certificate policy. W3C Recommendations and OpenID final errata text remain separate from application authorization. SSDF 1.1 final and 1.2 draft are distinct. Most RFC and W3C publisher snapshots were about three months old, and RFC 9126 metadata retrieval was limited to the publication category. Exact source dates, scope and freshness are recorded per row.

- **2026-12-08 integration:** 34 staged observations from PRs #9, #10 and #11 were reconciled into this draft, with the original reports retained unchanged and all prior audit entries preserved. See the [register's integration note](agent-movement.md#isoiec-assurance-and-lifecycle-integration--2026-12-08) for spot checks and source caveats. Review of the combined draft and final source/rights approval remain outstanding; the staging reports describe their original preparation state.

## Repeatable checks

```sh
node tools/check-agent-movement-catalog.mjs
node tools/check-agent-movement-catalog.mjs --self-test
node tools/check-agent-movement-catalog.mjs --pending
```

The offline validator checks CSV parsing and width, unique IDs, exact source-name/link coverage, access-date/metadata-review consistency, audit referential integrity, alias targets, category counts and required README/guide links. Mutation tests reject malformed quoted CSV, duplicate IDs, wrong row width, missing Markdown rows, bad audit targets, self-aliases, falsely populated access dates, incorrect discovery Markdown review labels, and missing/incorrect historical observation cells. The deterministic pending queue partitions unreviewed records by priority. The strengthened validator also verifies valid research tracks, exact CSV-to-Markdown research fields, audit/change-watch and review-note consistency, dynamic alias labels, valid catalog access dates and navigation for all four project registers. The mutation harness checks that every mutation changes input and triggers its intended diagnostic; false-promotion testing no longer requires pending entries. This checker never fetches a network URL or certifies a standard. The same validation functions were executed against the generated catalog in the connected review environment before commit. The read-only workflow previously passed on PR #4 at commit 1d455630 (run 47500605253; 16 negative controls). The integrated 2026-12-08 inputs are checked with the same validator functions before committing; the new commit requires its own hosted run. The historical CI result is not carried forward as a new-head pass. The new pending queue is computed from the current catalog and audit records rather than duplicated in a separate manually maintained file.

## Issue tracking

- #5: remaining publisher metadata review and ambiguous references (100 pending in the integrated draft).
- #6: reproducible catalog validator and read-only CI.
- #7: deduplicated cross-project reference index; retain project-specific observations.

## Remaining work

- [x] Record publisher metadata observations for all 58 Core discovery entries (32 prior observations plus 26 in this pass). Scoped series, draft, successor, alias and legal records are not fully verified normative documents.
- [x] Record scoped observations for all 42 historical references, including 34 in this pass. Preserve the original historical records.
- [x] Record 32 further conditional observations covering the main security, state-encoding, identity and provenance reference batch.
- [x] Reconcile the 34 staged ISO/IEC, assurance and lifecycle observations into the draft ledger while preserving their notes and reports.
- [ ] Review remaining 100 records without a December observation: 50 Conditional discoveries, then 50 Watch discoveries. Prioritize cloud/edge, runtime compatibility, API/transport and remaining security governance references. Use `--pending` to obtain the exact stable-ID queue; do not bulk-stamp access dates.
- [ ] Revisit scope-limited historical observations (grouped drafts, cached publisher pages, living specs, multi-component packages and KEP implementation status) before calling them fully current or implementation-ready.
- [ ] Distinguish general landing pages from exact edition-specific links. Semantic duplicates beyond the known RFC 8693 alias remain possible; reconcile cross-project IDs without discarding history.
- [ ] Assess scoped requirements only after reading legitimate normative text; do not reproduce licensed standards in the repo.
- [ ] Map selected standards to explicit requirement, implementation boundary, test oracle and result. The public guide is a proposal, not implementation or research validation.
- [ ] Integrate with other project registers deliberately; the shared main branch now includes all four project registers. Preserve every project entry after review/rebase.
- [ ] Obtain human editorial, rights/disclosure and scope review. Prior hosted catalog CI was observed; integrated-head CI, legal assessment, full rights audit and automatic merge are not implied.

This public register contains standards metadata and newly written neutral descriptions, not private implementation, confidential source documents, unpublished experiments, credentials or sensitive issue discussions.
