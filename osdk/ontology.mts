import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tsuchifumi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEarthingAccessSite = defineObject({
  apiName: "EarthingAccessSite",
  displayName: "Earthing Access Site",
  pluralDisplayName: "Earthing Access Sites",
  description: "A physical location where earthing (ground connection) access is available or monitored, such as a park, beach, or institutional campus.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    latitude: dbl(),
    longitude: dbl(),
    isPubliclyAccessible: bool(),
    lastVerified: ts(),
    modelId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmfExposureObservation = defineObject({
  apiName: "EmfExposureObservation",
  displayName: "EMF Exposure Observation",
  pluralDisplayName: "EMF Exposure Observations",
  description: "A single measurement record of ambient electromagnetic field intensity at a specific site and time, treated as a hypothesis rather than a diagnosis.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    measuredFieldStrength: dbl(),
    measurementBand: str(),
    observationTimestamp: ts(),
    isWithinBaseline: bool(),
    instrumentModel: str(),
    siteId: str(),
    hypothesisId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalBaseline = defineObject({
  apiName: "RegionalBaseline",
  displayName: "Regional Baseline",
  pluralDisplayName: "Regional Baselines",
  description: "An aggregate statistical baseline derived from regional data used to contextualize individual EMF observations without making individual health claims.",
  primaryKeyPropertyApiName: "baselineId",
  titlePropertyApiName: "baselineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    baselineId: str(),
    regionCode: str(),
    meanFieldStrength: dbl(),
    stdDeviation: dbl(),
    sampleCount: int(),
    asOfTimestamp: ts(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemDynamicsModel = defineObject({
  apiName: "SystemDynamicsModel",
  displayName: "System Dynamics Model",
  pluralDisplayName: "System Dynamics Models",
  description: "A system-dynamics model representing feedback loops and stock-flow relationships relevant to earthing access, public-space usage, and institutional policy.",
  primaryKeyPropertyApiName: "modelId",
  titlePropertyApiName: "modelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    modelId: str(),
    modelName: str(),
    feedbackLoopCount: int(),
    isCalibrated: bool(),
    lastSimulationRun: ts(),
    simulationHorizonDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskHypothesis = defineObject({
  apiName: "RiskHypothesis",
  displayName: "Risk Hypothesis",
  pluralDisplayName: "Risk Hypothesises",
  description: "A contested health claim or risk hypothesis recorded as a testable proposition, never as a diagnosis or product recommendation.",
  primaryKeyPropertyApiName: "hypothesisId",
  titlePropertyApiName: "hypothesisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    hypothesisId: str(),
    hypothesisStatement: str(),
    evidenceLevel: str(),
    isFalsifiable: bool(),
    proposedTest: str(),
    reviewTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicSpaceReliefRecord = defineObject({
  apiName: "PublicSpaceReliefRecord",
  displayName: "Public Space Relief Record",
  pluralDisplayName: "Public Space Relief Records",
  description: "An aggregate record documenting low-risk public-space relief interventions and their outcomes, using only aggregate regional data.",
  primaryKeyPropertyApiName: "reliefRecordId",
  titlePropertyApiName: "reliefRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reliefRecordId: str(),
    interventionType: str(),
    participantCount: int(),
    durationMinutes: int(),
    isLowRisk: bool(),
    recordTimestamp: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteObservations = defineLink({
  apiName: "siteObservations",
  one: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmfExposureObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkObservationBaselineContext = defineLink({
  apiName: "observationBaselineContext",
  one: {
    object: objEmfExposureObservation,
    metadata: {
      apiName: "baseline",
      displayName: "baseline",
      pluralDisplayName: "baseline",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalBaseline,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkModelSiteContext = defineLink({
  apiName: "modelSiteContext",
  one: {
    object: objSystemDynamicsModel,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "models",
      displayName: "models",
      pluralDisplayName: "models",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "modelId",
});

export const linkHypothesisObservationEvidence = defineLink({
  apiName: "hypothesisObservationEvidence",
  one: {
    object: objRiskHypothesis,
    metadata: {
      apiName: "hypothesis",
      displayName: "hypothesis",
      pluralDisplayName: "hypothesis",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmfExposureObservation,
    metadata: {
      apiName: "evidenceObservations",
      displayName: "evidenceObservations",
      pluralDisplayName: "evidenceObservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "hypothesisId",
});

export const linkReliefSiteRecord = defineLink({
  apiName: "reliefSiteRecord",
  one: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "siteViaReliefSiteRecord",
      displayName: "siteViaReliefSiteRecord",
      pluralDisplayName: "siteViaReliefSiteRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicSpaceReliefRecord,
    metadata: {
      apiName: "reliefRecords",
      displayName: "reliefRecords",
      pluralDisplayName: "reliefRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const actionLogEmfObservation = defineCreateObjectAction({
  objectType: objEmfExposureObservation,
  apiName: "log-emf-observation",
  displayName: "Log EMF Observation",
  description: "Record a new ambient EMF exposure measurement at a monitored site, tagged as a hypothesis-grade observation.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    measuredFieldStrength: reqDbl(),
    measurementBand: reqStr(),
    observationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeRegionalBaseline = defineCreateObjectAction({
  objectType: objRegionalBaseline,
  apiName: "recompute-regional-baseline",
  displayName: "Recompute Regional Baseline",
  description: "Recalculate the aggregate statistical baseline for a region from the latest observation ledger.",
  status: "active",
  parameterConfiguration: {
    baselineId: reqStr(),
    regionCode: reqStr(),
    meanFieldStrength: reqDbl(),
    stdDeviation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSystemDynamicsSimulation = defineCreateObjectAction({
  objectType: objSystemDynamicsModel,
  apiName: "run-system-dynamics-simulation",
  displayName: "Run System Dynamics Simulation",
  description: "Execute a simulation run of the system dynamics model over the configured time horizon.",
  status: "active",
  parameterConfiguration: {
    modelId: reqStr(),
    modelName: reqStr(),
    feedbackLoopCount: reqInt(),
    isCalibrated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewRiskHypothesis = defineCreateObjectAction({
  objectType: objRiskHypothesis,
  apiName: "review-risk-hypothesis",
  displayName: "Review Risk Hypothesis",
  description: "Update the evidence level and review timestamp for a contested health claim hypothesis.",
  status: "active",
  parameterConfiguration: {
    hypothesisId: reqStr(),
    hypothesisStatement: reqStr(),
    evidenceLevel: reqStr(),
    isFalsifiable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPublicSpaceRelief = defineCreateObjectAction({
  objectType: objPublicSpaceReliefRecord,
  apiName: "register-public-space-relief",
  displayName: "Register Public Space Relief",
  description: "Log an aggregate record of a low-risk public-space relief intervention at a monitored site.",
  status: "active",
  parameterConfiguration: {
    reliefRecordId: reqStr(),
    interventionType: reqStr(),
    participantCount: reqInt(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
