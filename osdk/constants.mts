export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tsuchifumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tsuchifumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tsuchifumiearthingobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTsuchifumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tsuchifumi Earthing Access Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for evidence-honest observation of institutional earthing access, ambient EMF exposure, and low-risk public-space relief using aggregate regional data." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tsuchifumi-earthing-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EarthingAccessSite": "siteId",
  "EmfExposureObservation": "observationId",
  "RegionalBaseline": "baselineId",
  "SystemDynamicsModel": "modelId",
  "RiskHypothesis": "hypothesisId",
  "PublicSpaceReliefRecord": "reliefRecordId"
} as const;
export const ACTION_BINDINGS = {
  "log-emf-observation": {
    "objectType": "EmfExposureObservation",
    "primaryKey": "observationId"
  },
  "recompute-regional-baseline": {
    "objectType": "RegionalBaseline",
    "primaryKey": "baselineId"
  },
  "run-system-dynamics-simulation": {
    "objectType": "SystemDynamicsModel",
    "primaryKey": "modelId"
  },
  "review-risk-hypothesis": {
    "objectType": "RiskHypothesis",
    "primaryKey": "hypothesisId"
  },
  "register-public-space-relief": {
    "objectType": "PublicSpaceReliefRecord",
    "primaryKey": "reliefRecordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
