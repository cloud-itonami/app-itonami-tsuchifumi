<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsuchifumi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsuchifumi-v1`
- **Display Name**: Tsuchifumi Earthing Access Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `earthingAccessObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `earthingAccessObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EarthingAccessSite` (PK: `entityId`) — A physical location where institutional earthing access is available or provisioned.
- `EmfExposureObservation` (PK: `entityId`) — An append-only ledger entry recording ambient electromagnetic field exposure measurements at a site.
- `PublicSpaceReliefRecord` (PK: `entityId`) — A record of low-risk public-space relief provisioned to reduce cumulative exposure burden.
- `RegionalBaseline` (PK: `entityId`) — Aggregate regional reference data used for contextual comparison of exposure observations.
- `RiskHypothesis` (PK: `entityId`) — A contested health claim treated as a testable hypothesis, never as a diagnosis or product recommendation.
- `SystemDynamicsModel` (PK: `entityId`) — A system-dynamics simulation model capturing feedback loops and emergent behavior in the earthing-access domain.
