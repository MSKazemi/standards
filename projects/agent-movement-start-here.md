# Agent Movement standards — start here

**Review:** 2026-12-04 (Europe/Rome). **Research guidance only.** A staged standards-alignment plan for synthetic AI-agent task-continuity studies; no software behavior, deployment authorization or conformance is asserted.

## Read the evidence first

The [complete inventory](agent-movement.md) contains 284 catalog records. The [machine-readable catalog](../data/agent-movement-standards.csv) preserves 42 historical records and 242 discovery records. The [publisher metadata audit](../data/agent-movement-source-audit.csv) records 118 dated observations, including all 42 historical records and 76 discovery records and one explicit duplicate alias. All 58 Core-priority discovery records and all 42 historical records now have scoped observations; IEC series and community-draft observations remain scoped or provisional. A checked title or edition is not a checked normative clause.

**Corrections:** RFC 8785 is Informational; RFC 9700 is BCP; ISO/IEC TR 42106:2026 is a Technical Report; ISO/IEC TS 8200:2024 addresses controllability of automated AI systems. ISO/IEC 24970 and 42105 are shown under publication, not published, in observed ISO records. OpenID Federation 1.1 is an approved final specification. The conversation-records draft has been replaced by a vCon extension proposal. RFC 8446 is superseded by RFC 9846 for TLS 1.3; RFC 9052 is part of STD 96; JSON Schema 2020-12 is a project-published draft dialect. IEC 61508 Part 1 has a newer observed pre-release, not a confirmed final edition. See the audit for links.

## NOW — three concrete research work packets

| Work packet | References to read | Deliverable | Independent falsifier |
| --- | --- | --- | --- |
| A. Delegated authority and revocation | RFC 6749/6750 plus 9700, 8693, 7009, 7662, 8705, 9449, 8725, 9846; NIST SP 800-207 | Minimal audience/sender-bound authorization profile and explicit cut/closure state machine | Stale worker with copied or withdrawn authority reaches a covered protected effect; unreachable sink incorrectly reported closed |
| B. Semantic continuity and portable evidence | RFC 8259/8785, JSON Schema Draft 2020-12, CloudEvents 1.0.2, OpenAPI 3.2.1, PROV-DM/O, Trace Context, RFC 9052, RFC 9943/9942 | Versioned approved-state contract, immutable identity/operation IDs, evidence envelope, independent verifier | Two executors sign contradictory ownership; valid serialized state cannot resume; omitted evidence falsely reported complete |
| C. Controllability and fair evaluation | ISO/IEC TS 8200, 5338, 25059, TS 42119-2, TR 42106; IEEE 7001/7009; ISO/IEC 23894 | Predeclared stay/restart/delegate/relocate comparison, explicit hold/refuse/unknown, independent effect oracle, failure tests | Unsafe effect counted as success; refusal conflated with completion; advantage disappears on held-out tasks |

## Version pinning before experiments

The historical follow-up identifies newer observed releases for SPIRE, OPA, OpenTelemetry, Temporal, LangGraph, Kubernetes, OpenEnv, OpenSandbox, CRIU, Rekor and DBOS. Use the [dated audit](../data/agent-movement-source-audit.csv) to select reproducible component combinations; do not silently update a frozen experiment. KEP feature targets, software tags, monorepo release dates, draft documents and formal normative publications are different kinds of evidence. A living format or partial grouped-record review still needs a precise revision before normative or experimental use.

## NEXT — compatibility and cross-boundary trust

Investigate A2A delegation, MCP version negotiation and least-privilege tool rebinding; federation, SPIFFE and WIMSE only as scoped trust/identity mechanisms; structured event delivery and durable recovery. Draft-specific features stay experimental and pinned. Do not equate federated identity with task continuity.

## LATER — conditional deployments

DDS Security, OPC UA, hardware attestation, cloud/edge orchestration, ISO 12100 and IEC/ISA safety/security requirements are deployment-specific. Before physical actuation, require independent hazard assessment, separate safety controllers and operator approval. Simulator results never establish real robot conformity. Before a regulated or commercial deployment, assess applicable legal scope independently.

## Evidence contract

For each work packet, record (1) publisher reference and checked edition, (2) precisely scoped requirement and assumptions, (3) control and threat/failure model, (4) independent positive and negative test cases, (5) exact observed result and unobserved routes, (6) limitations and non-claims. Use existing implementation-project issue owners; avoid creating an alternative authority system or a second backlog here.

Keep distinct identity versus authority versus actual effect enforcement; delegation versus exclusive task ownership transfer; serialization versus semantic continuity; token revocation versus verified closure; signatures and timestamps versus truth/completeness; and published guidance versus certification.

## Maintenance

From the repository root, using Node.js 18 or later:

```sh
node tools/check-agent-movement-catalog.mjs
node tools/check-agent-movement-catalog.mjs --self-test
node tools/check-agent-movement-catalog.mjs --pending
```

The checker needs no external libraries or network. It checks structure, referential integrity and consistency, not publisher URL availability or substantive accuracy. See [verification](agent-movement-verification.md).
