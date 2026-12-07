# Software lifecycle, requirements and verification — shared engineering methodology

**Study date:** 2026-12-08 (Europe/Rome). **Status:** proposed research and design for [issue #5](https://github.com/MSKazemi/standards/issues/5); staged metadata and a public reusable workflow, not implemented product policy or a conformance claim. **Audience:** maintainers and research contributors across Agent Movement, YazSes, NovaFabric and KubeIntellect.

## 1. Scope, evidence and accounting

Observed main at [a2bd986](https://github.com/MSKazemi/standards/tree/a2bd986fe9eb2b4671c91400706e8c53b57f04c3), containing 118 scoped observations. [Draft PR #4](https://github.com/MSKazemi/standards/pull/4) remains open at [1d455630](https://github.com/MSKazemi/standards/tree/1d45563051c369037f7e48e69c94daf801c03298). The source catalogue blob is `27593484c7b8c82468870080e200fbf0e90bfb1c`; audit blob `b5109118f198e6532fb68a9d2cd19e0254800a83`. Recounted 284 catalogue entries and 150 audit rows. Read back the additional 17 rows in [PR #9](https://github.com/MSKazemi/standards/pull/9) at `34de4dc085c0a1a31ca127ddbdaacc8867712602`, and 12 in [PR #10](https://github.com/MSKazemi/standards/pull/10) at `73a9fd28c413a422498491ce5816ae089e62fbb7`. All are unmerged. [PR #8](https://github.com/MSKazemi/standards/pull/8) proposes the separate reference-index design.

This slice studies four lifecycle/requirements/testing records selected in the preceding handoff and one adjacent data-quality record. Verified by CSV read-back that all five original IDs are Conditional, exist, and are absent from all prior 179 unique recorded/staged observations. The testing series is one grouped catalogue entry, not one edition and not multiple new catalogue rows.

| Baseline / cumulative projection | Scoped records | Conditional pending | Watch pending | Total pending |
| --- | ---: | ---: | ---: | ---: |
| PR #4 observed | 150 | 82 | 52 | 134 |
| PR #4 + #9 + #10 if integrated | 179 | 55 | 50 | 105 |
| Above plus this batch if integrated | 184 | 50 | 50 | 100 |

Projection is conditional on review, integration and validation, not current main coverage or a conformance percentage. Method: individually numbered ISO publication and development-project pages, lifecycle history and SC 7 catalogue excerpts; compare old and new metadata when snapshots conflict. Research date is the date the retrieved material was consulted. Indexed extracts may be cached; no full-text licensed requirements, complete amendment review, local tests or hosted CI performed.

## 2. Publisher metadata

| Reference | Observed status | Significance |
| --- | --- | --- |
| [ISO/IEC/IEEE 12207:2026](https://www.iso.org/standard/90219.html) | Edition 2, published 2026-04-29, 60.60; [2017 edition](https://www.iso.org/standard/63712.html) withdrawn on same date | Review any 2017-based engineering profile before claiming alignment with 2026. Preserve historical version and evidence. |
| [ISO/IEC/IEEE 15288:2023](https://www.iso.org/standard/81702.html) | Edition 2, published 2023-05-16, 60.60; 2015 withdrawn | Define system boundary, operational stakeholders and system-level verification. |
| [ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html) | Edition 2, published 2018-11-28, confirmed 2024-05-10, revision planned 90.92 from 2026-02-16 | Requirements engineering baseline remains published. |
| [ISO/IEC/IEEE DIS 29148](https://www.iso.org/standard/94091.html) | Separate development project, stage 40.20; DIS ballot initiated 2026-09-14 | Not a released replacement. Individual page identifies edition 3; older embedded preview on the base page identifies edition 1. Recheck; no claim that the ballot completed or the draft is final. |
| [ISO/IEC 25012:2008](https://www.iso.org/standard/35736.html) | Edition 1, published 2008-12; confirmed 2025-01-03, stage 90.93 | Structured-data quality evaluation; does not by itself prove semantic continuity or model correctness. |

Publisher observations for 12207, 15288 and 25012 are narrow metadata and scope checks. No process model is mandated by this proposed project workflow. Before using exact clauses, obtain lawful access, verify edition, amendments and relevant requirements, and record clause IDs rather than copying protected text.

### 2.1 Part-specific testing reference map

The [SC 7 catalogue](https://www.iso.org/committee/45086/x/catalogue/) and individual pages show distinct publications and development projects. Parts shown are the scoped set found in this study; not an exhaustive historical audit of every series member, correction or edition.

| Individual publication/project | Observed month or development stage | Proposed use |
| --- | --- | --- |
| [ISO/IEC/IEEE 29119-1:2022](https://www.iso.org/standard/81291.html) | 2022-01; published ed. 2, 60.60 | Shared test terminology |
| [ISO/IEC/IEEE 29119-2:2021](https://www.iso.org/standard/79428.html) | 2021-10; published ed. 2, 60.60 | Plan and manage test work |
| [ISO/IEC/IEEE 29119-3:2021](https://www.iso.org/standard/79429.html) | 2021-10; published ed. 2, 60.60 | Consistent test evidence records |
| [ISO/IEC/IEEE 29119-4:2021](https://www.iso.org/standard/79430.html) | 2021-10; published ed. 2, 60.60 | Risk-based selection of test techniques |
| [ISO/IEC/IEEE 29119-5:2024](https://www.iso.org/standard/87233.html?browse=ics) | 2024-12; published ed. 2, 60.60 | Optional reusable keyword test interface; not a required new framework |
| [ISO/IEC TR 29119-6:2021](https://www.iso.org/standard/81293.html) | 2021-07; published TR ed. 1, 60.60 | Lightweight iteration-compatible testing |
| [ISO/IEC/IEEE 29119-8](https://www.iso.org/standard/89908.html) | Ed. 1, 60.00 under publication; page displays 2026-12, not released in observed status | Watch model-based tests; do not treat as final |
| [ISO/IEC TR 29119-11:2020](https://www.iso.org/standard/79016.html) | 2020-11; published TR, 90.60 review closed 2026-03-05 | AI test-oracle limitations; monitor review outcome |
| [ISO/IEC TR 29119-13:2022](https://www.iso.org/standard/84220.html) | 2022-11; published TR, 60.60 | Only where biometric scope actually applies; no medical inference |
| [ISO/IEC/IEEE DIS 29119-14](https://www.iso.org/standard/88837.html) | Ed. 1, DIS registered 40.00 on 2026-11-10 | Watch data migration testing, especially portable state; not a final standard |
| [ISO/IEC/IEEE CD 29119-15](https://www.iso.org/standard/92493.html) | Ed. 1, committee draft 30.00 | Watch static-analysis project |
| [ISO/IEC/IEEE AWI 29119-16](https://www.iso.org/standard/94758.html?browse=tc) | Ed. 1, approved work item 20.00 | Watch testing ontology; not a released schema |

Older cached catalogue (about three months old) showed Part 8 at 50.20 and Part 14 at 30.60; a month-old Part 14 alternate link ([older snapshot](https://www.iso.org/standard/88837.html?browse=ics)) showed 30.99. Newer indexed extracts support 60.00 and 40.00 respectively. Do not equate any of these development stages with publication. Recheck before adopting a draft. Part 11 remains a published TR in its individual record despite review status. Part 6, 11 and 13 are Technical Reports, not jointly issued ISO/IEC/IEEE Standards merely because they belong to the same family. Part 1–5 prior editions are shown withdrawn in the committee catalogue.

For AI-specific test planning, [ISO/IEC TS 42119-2:2025](https://www.iso.org/standard/84127.html) is already a reviewed catalogue record, published 2025-11. It concerns applying the testing family to AI systems; no duplicate row is needed. It is not the same document as TR 29119-11. Treat the generic NIST TEVV lead from #10 as unresolved.

### 2.2 Cross-project discrepancies observed at the pinned repository snapshot

| Project | Existing source | Findings / action proposal |
| --- | --- | --- |
| YazSes | [Markdown register](../projects/yazses.md) | 12207:2017 remains explicitly listed. Keep historical context and add a dated successor observation after editorial review. 29148:2018 and 29119-1:2022 named separately. |
| KubeIntellect | [CSV](../data/kubeintellect-standards.csv) | `ki-iso-iec-ieee-12207`, `ki-iso-iec-ieee-15288`, `ki-iso-iec-ieee-29148`, `ki-iso-iec-ieee-29119-series`, `ki-iso-iec-25012` all await edition/link review. Map work identity conservatively, not an asserted exact edition. |
| NovaFabric | [CSV](../data/novafabric-standards.csv) | `NF-STD-0180` is a grouped 29119 reference with no curated link; `NF-STD-0261` explicitly names 29148:2018 and flags a revision draft. Neither is implementation evidence. |
| Agent Movement | [CSV](../data/agent-movement-standards.csv) | Five existing pending rows in this batch; one grouped series. Proposed evidence is staged below, not applied. |

Do not silently re-label YazSes historical use of 2017 as use of 2026, equate a series with Part 1, or convert an unverified family label to exact edition in #8. No other project register is changed in this slice. Project maintainers decide relevance and approve any successor notes.

## 3. Shared lightweight verification workflow (original design proposal)

This is an extension of the existing [adoption guide](how-to-use-standards.md), [verification methodology](verification-methodology.md) and [adoption record template](../templates/standard-adoption-record.md), not a competing lifecycle process or reproduction of ISO test documentation. Use the existing template in the owning project. Keep the standards repository as public reference and guidance; actual requirement decisions, code, tests and sensitive evidence live in the owning project.

| Gate | Owner role / artifact | Exit criterion |
| --- | --- | --- |
| G0 — Applicability | ChatGPT proposes; maintainer reviews. Pinned reference/profile and scope decision. | Identify user need, system boundary, standard edition, applicability, exclusions and evidence needed. Unknown legal/normative matters remain open. |
| G1 — Requirements | ChatGPT drafts; maintainer approves. Stable requirement IDs, risk and acceptance criteria. | One falsifiable behavior per requirement; define preconditions, observable output, forbidden effect, oracle, and approved thresholds. Trace to stakeholder need/decision, not invented clause text. |
| G2 — Design/test plan | ChatGPT drafts; Claude Code reconciles with actual repo. ADR/issue, traceability and negative cases. | Define interfaces, threat/failure assumptions, environment, independent oracle where available, expected states, compatibility and recovery. No speculative new dependency. |
| G3 — Implementation | Claude Code. Scoped diff and local evidence. | Only approved scope; no public secrets, real customer inputs or unsafe production tests. Include tests and rollback. |
| G4 — Verification/validation | Claude Code runs tests; ChatGPT reviews results; independent reviewer where feasible. | Check against requirements and intended use separately. Positive, negative, relevant compatibility and actual integration tests. Mock-only evidence labeled. Fail/unknown blocks an affected claim. |
| G5 — Release and maintenance | Human owner. Evidence-linked release decision and limitations. | Approved applicable requirements satisfied at declared scope; unresolved critical gaps block release or feature remains disabled. No broad conformance claim. Review on issuer/product change and preserve historical evidence. |

The gates are logical evidence checkpoints, not a required waterfall: iterate G1–G4 on a small change, carry forward valid evidence only when scope, version and assumptions remain unchanged, and require review on a material change. For an AI feature, distinguish deterministic safety/authorization invariants from statistical behavior. For statistical evaluation predeclare dataset, sampling, metric, threshold and uncertainty; thresholds require owner approval. Do not count retries as independent trials, discard failed trials, or infer general quality from a single seed. For cryptographic or access-control checks use deterministic fail-closed assertions. An independent oracle must be independent of the property being tested; a producer verifying its own output is internal evidence, not independent proof.

### 3.1 Minimal traceability contract

Extend the existing template's requirement-to-evidence row with these concepts when applicable. This is a proposed record convention, not a file schema mandate.

| Record | Minimum data |
| --- | --- |
| Requirement | Stable ID, revision, owner, originating need/ADR/issue, reference edition/profile (clause ID only if consulted), component, precondition, expected observable outcome, forbidden effect, acceptance threshold, exclusions |
| Test specification | Test ID, requirement IDs, versioned fixture, setup, procedure, oracle, positive/negative/boundary/compatibility type, expected result and clean-up |
| Run evidence | Test ID/revision, commit, exact command, tool/dependency versions, environment and mock/real label, fixture digests, exit code, raw output pointer, actual result, time, reviewer |
| Release decision | Tested commit, requirement coverage, not-run/fail/unknown cases, evidence links, residual risk, approver, decision, re-review trigger |

Result vocabulary: `not-run`, `pass`, `fail`, `blocked`, `inconclusive`, `not-applicable` (last only with rationale/owner approval). A passed test is not a passed requirement unless all required cases and assumptions are satisfied. Distinguish planned cases from actual executions; never calculate a success rate by dropping unknowns. One requirement may link to several tests and one test to several requirements. Keep stable IDs, append new evidence rather than rewrite old results, and mark obsolete evidence with the changed assumption. No mandatory external purchase, certification or new framework is introduced.

## 4. Four proposed pilot requirement-to-test designs

These are synthetic public examples derived from the scope of the existing project registers and reuse matrix, not claims about existing features or newly authorized product changes. Exact commands, actual code paths and fixtures must be determined by Claude Code in each owning repository. Keep one pilot at a time; the human owner chooses priority. All proposed tests are **not run**.

| Project / example requirement | Positive test and oracle | Negative / uncertainty test | Evidence / boundary |
| --- | --- | --- | --- |
| Agent Movement / AM-REQ-PILOT-01: an authorized handoff preserves selected state and prevents stale executor effects in a synthetic controlled environment | Compare source/destination typed state, reference digest and approved context; effect sink independently records at most the allowed effect for current execution epoch | Simulate lost acknowledgment, stale source, unsupported schema and incomplete state; deny stale effect; classify unknown completion for reconciliation rather than silently retry | State manifest, epoch/decision trace, sink records, recovery outcome. Digest equality is not semantic equivalence; no exactly-once claim without independent sink evidence. |
| KubeIntellect / KI-REQ-PILOT-01: proposed scoped cluster operation is checked against an approved effect plan | In isolated disposable test environment, approved bounded operation produces expected observed postcondition; compare independent API/sink observation to approved plan | Wrong namespace/verb, expired approval, stale execution epoch or unknown effect: reject or hold; show no forbidden mutation | Pinned environment, authorization decision, before/after state and audit. No production cluster or policy change authorized. |
| NovaFabric / NF-REQ-PILOT-01: a declared evidence profile can be verified offline against a pinned trust policy | Verify unmodified synthetic fixture with independent verifier and no network; check exact supported format and required evidence set | Alter payload, wrong key, omit required attachment, unsupported schema; reject or explicitly report unknown/unsupported | Fixture digest, verifier version, trust inputs, logs and expected scope. Valid signature does not establish completeness of all external actions or agent intent. |
| YazSes / YZ-REQ-PILOT-01: explicitly offline dictation mode does not initiate network egress during selected synthetic audio workflow | With consent-free synthetic audio, observe local processing and UI result; independent network monitor records no application egress under pinned test conditions | Attempt to select network-only optional capability while offline; verify user-facing unavailable/disabled state and no egress | OS/application version, fixture digest, monitoring method, limitations and logs. A test on one OS/input is not a proof of universal privacy or ASR quality. |

For the AI portions, the pilot invariants are not substitutes for accuracy, robustness or bias evaluation. Add such evaluation only with an approved benchmark protocol and data consent/licensing boundaries. Do not infer cross-project feature equivalence from using the same methodology. All existing project governance, release and privacy policies retain precedence.

## 5. Staged audit rows

Existing ten-column ledger schema, same stable ID as canonical_id, outcome `reviewed_metadata` for the scoped observations only. The series row has mixed maturity and is not a blanket final-standard claim. One grouped row with links to members; no new source entry or semantic alias. Preserve the report as provenance.

```csv
record_id,checked_on,outcome,reference_checked,date_as_reported,publisher_status,evidence_url,additional_evidence_url,canonical_id,review_note
expanded-iso-iec-ieee-12207-software-lifecycle-processes,2026-12-08,reviewed_metadata,ISO/IEC/IEEE 12207:2026,2026-04-29,Published International Standard (edition 2; 60.60); supersedes withdrawn 2017 edition,https://www.iso.org/standard/90219.html,https://www.iso.org/standard/63712.html,expanded-iso-iec-ieee-12207-software-lifecycle-processes,Publisher extracts crawled yesterday and today respectively. Edition 2 published and edition 1 withdrawn on 2026-04-29. Software lifecycle processes can be tailored to iterative work; not a prescribed development method or agent runtime contract. Existing profiles citing 2017 need explicit edition-gap review; do not silently change historical claims.
expanded-iso-iec-ieee-15288-system-lifecycle-processes,2026-12-08,reviewed_metadata,ISO/IEC/IEEE 15288:2023,2023-05-16,Published International Standard (edition 2; 60.60); 2015 edition withdrawn,https://www.iso.org/standard/81702.html,,expanded-iso-iec-ieee-15288-system-lifecycle-processes,"Publisher extracts crawled on research date. Scope includes system lifecycle and systems of systems. Use to define system boundary, stakeholders, interfaces and operational acceptance; not proof of safe system integration. No exhaustive amendment assessment performed."
expanded-iso-iec-ieee-29119-software-testing-series,2026-12-08,reviewed_metadata,"ISO/IEC/IEEE 29119 series (scoped parts 1–6, 8, 11, 13–16)",2020–2024 (selected published parts); draft stages observed 2026-12-08,Mixed family: published Standards and Technical Reports plus separate development projects; scoped metadata only,https://www.iso.org/standard/81291.html,https://www.iso.org/committee/45086/x/catalogue/,expanded-iso-iec-ieee-29119-software-testing-series,"Part 1 primary link supports only that part; additional official SC 7 catalogue and individually numbered publisher links in the research report support other members. Parts 1:2022, 2–4:2021, 5:2024, TR 6:2021, TR 11:2020 and TR 13:2022 are published; 8 under publication, DIS 14, CD 15, AWI 16 under development in newer indexed extracts. Older cached catalogue shows earlier stages. No single series edition or complete normative coverage claimed; preserve grouped identity."
expanded-iso-iec-ieee-29148-requirements-engineering,2026-12-08,reviewed_metadata,ISO/IEC/IEEE 29148:2018; separate DIS successor,2018-11-28 (published); 2026-09-14 (DIS ballot initiation),Published International Standard (edition 2; 90.92 revision planned); successor under development (40.20 observed),https://www.iso.org/standard/72089.html,https://www.iso.org/standard/94091.html,expanded-iso-iec-ieee-29148-requirements-engineering,"Individual publisher extracts crawled on research date, opened base snapshot two days old. Confirmed in 2024, revision approved 2026-02-16. Individual DIS page labels edition 3; base embedded preview says edition 1, so prefer the individual project and flag mismatch. DIS ballot stage is not publication. Requirements traceability guidance; no clause-level conformance assessed."
expanded-iso-iec-25012-data-quality-model,2026-12-08,reviewed_metadata,ISO/IEC 25012:2008,2008-12; 2025-01-03 (confirmation),Published International Standard (edition 1; confirmed 90.93),https://www.iso.org/standard/35736.html,,expanded-iso-iec-25012-data-quality-model,"Publisher metadata crawled on research date; confirmed 2025, no edition replacement observed. Structured-data quality model; use to select context-dependent metrics and acceptance thresholds. Byte integrity alone does not establish semantic completeness or correct task continuity. Not an ML data quality series replacement."
```

## 6. Claude Code handoff — integrate and demonstrate one pilot after approval

**Catalogue integration** (repo MSKazemi/standards, issue #5, P1 existing research gate): use actual reviewed base (pinned #4 and staged #9/#10 above are inputs, not a mandate to overwrite newer data). Recheck all five IDs, review publisher metadata and grouped-part caveats, reconcile any later observations. Append approved audit rows and synchronize only corresponding fields in `data/agent-movement-source-audit.csv`, `data/agent-movement-standards.csv`, `projects/agent-movement.md`, `projects/agent-movement-verification.md` and required navigation/counts. Preserve all prior evidence and 284 source IDs, 42 historical records, tiers/tracks and applicability. Match existing checker invariants: accessed=checked_on; latest_version=reference_checked; maturity=publisher_status; primary_source_url=evidence_url; change_watch_url=additional_evidence_url or evidence_url; one correct review marker; exact Markdown parity. No edits to other project registers or validator unless separately approved.

Run the existing commands locally (not executed here):

```sh
node tools/check-agent-movement-catalog.mjs
node tools/check-agent-movement-catalog.mjs --self-test
node tools/check-agent-movement-catalog.mjs --pending
```

At pinned #4 plus the three staging batches, expect 284 unique IDs; 184 audit rows (162 reviewed_metadata, 20 draft_metadata, one alias and one replaced_draft), 100 pending (50 Conditional, 50 Watch). Compute actual counts on current base and document any deviations. Verify source and evidence preservation; retain test logs and CI links if available. Draft integration PR linked to #5, no auto-merge or issue closure.

**Pilot implementation** (separate decision, not authorized by this report): maintainer selects one pilot and owning repo; Claude Code reads current AGENTS.md/CLAUDE.md or equivalent, existing ADRs/issues/tests, actual implementation and CI. Map to existing issue rather than duplicate, propose exact allowed paths, command and fixture before changing code. Do not change runtime solely because a standard was discovered. Use synthetic data, offline/local or disposable isolated environment as appropriate. Record expected vs actual observations, check intended failure mode (negative case must change the input or state and fail for the intended reason), evidence links, not-run tests and limitations. Return a draft PR with actual commit, commands/results and open decisions. ChatGPT reviews evidence, not just claims. Human approves scope, thresholds, merge and any public conformance statement. No force push, paid resources, private-data copying, external outreach or deployment.

## 7. Remaining decisions and next research

Accept/revise the proposed G0–G5 workflow and record convention; select a pilot in the owning repo; resolve whether and how to annotate the YazSes 2017 successor without losing history. Check exact amendments before clause-level adoption; verify newer publisher stages for 29148 and testing drafts. No milestones or delivery dates assumed; no automated monitoring configured. No code, canonical ledger, test or product behavior changed in this research slice. Next research: protocol/transport and portable state formats from the remaining Conditional queue, then the safety/regulatory/Watch cases. Issue #5 stays open.
