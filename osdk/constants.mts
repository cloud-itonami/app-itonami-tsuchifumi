export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsuchifumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsuchifumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.earthingaccessobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsuchifumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsuchifumi Earthing Access Observatory" as const;
export const ONTOLOGY_SUMMARY = "Evidence-honest ontology for institutional earthing access, ambient EMF exposure monitoring, and low-risk public-space relief using aggregate regional data only." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "earthingAccessObservatoryToRepositoryAnchor",
    "fromObject": "EarthingAccessSite",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "earthingAccessObservatoryToCanonicalParent",
    "fromObject": "EarthingAccessSite",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/earthing-access-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EarthingAccessSite": "entityId",
  "EmfExposureObservation": "entityId",
  "PublicSpaceReliefRecord": "entityId",
  "RegionalBaseline": "entityId",
  "RiskHypothesis": "entityId",
  "SystemDynamicsModel": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-emf-observation": {
    "objectType": "EmfExposureObservation",
    "primaryKey": "entityId"
  },
  "register-public-space-relief": {
    "objectType": "PublicSpaceReliefRecord",
    "primaryKey": "entityId"
  },
  "review-risk-hypothesis": {
    "objectType": "RiskHypothesis",
    "primaryKey": "entityId"
  },
  "recompute-regional-baseline": {
    "objectType": "RegionalBaseline",
    "primaryKey": "entityId"
  },
  "run-system-dynamics-simulation": {
    "objectType": "SystemDynamicsModel",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
