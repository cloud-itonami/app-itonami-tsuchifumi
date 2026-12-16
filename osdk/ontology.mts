import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEarthingAccessSite = defineObject({
  apiName: "EarthingAccessSite",
  displayName: "Earthing Access Site",
  pluralDisplayName: "Earthing Access Sites",
  description: "A physical location where institutional earthing access is available or provisioned.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    siteName: str(),
    latitude: dbl(),
    longitude: dbl(),
    accessTier: str(),
    isOperational: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmfExposureObservation = defineObject({
  apiName: "EmfExposureObservation",
  displayName: "EMF Exposure Observation",
  pluralDisplayName: "EMF Exposure Observations",
  description: "An append-only ledger entry recording ambient electromagnetic field exposure measurements at a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationId: str(),
    measuredFieldStrength: dbl(),
    frequencyBand: str(),
    measurementMethod: str(),
    observedAt: ts(),
    isCalibrated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicSpaceReliefRecord = defineObject({
  apiName: "PublicSpaceReliefRecord",
  displayName: "Public Space Relief Record",
  pluralDisplayName: "Public Space Relief Records",
  description: "A record of low-risk public-space relief provisioned to reduce cumulative exposure burden.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reliefId: str(),
    reliefType: str(),
    durationMinutes: int(),
    provisionedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalBaseline = defineObject({
  apiName: "RegionalBaseline",
  displayName: "Regional Baseline",
  pluralDisplayName: "Regional Baselines",
  description: "Aggregate regional reference data used for contextual comparison of exposure observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    regionName: str(),
    baselineFieldStrength: dbl(),
    sampleCount: int(),
    computedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskHypothesis = defineObject({
  apiName: "RiskHypothesis",
  displayName: "Risk Hypothesis",
  pluralDisplayName: "Risk Hypothesises",
  description: "A contested health claim treated as a testable hypothesis, never as a diagnosis or product recommendation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hypothesisId: str(),
    hypothesisStatement: str(),
    confidenceLevel: dbl(),
    proposedAt: ts(),
    isReviewed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemDynamicsModel = defineObject({
  apiName: "SystemDynamicsModel",
  displayName: "System Dynamics Model",
  pluralDisplayName: "System Dynamics Models",
  description: "A system-dynamics simulation model capturing feedback loops and emergent behavior in the earthing-access domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelId: str(),
    modelVersion: str(),
    feedbackLoopCount: int(),
    simulationHorizonDays: int(),
    lastRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteObservations = defineLink({
  apiName: "siteObservations",
  one: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmfExposureObservation,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteReliefProvisions = defineLink({
  apiName: "siteReliefProvisions",
  one: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "reliefRecords",
      displayName: "reliefRecords",
      pluralDisplayName: "reliefRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicSpaceReliefRecord,
    metadata: {
      apiName: "site",
      displayName: "site",
      pluralDisplayName: "site",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationBaselineComparison = defineLink({
  apiName: "observationBaselineComparison",
  one: {
    object: objEmfExposureObservation,
    metadata: {
      apiName: "baselineComparisons",
      displayName: "baselineComparisons",
      pluralDisplayName: "baselineComparisons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegionalBaseline,
    metadata: {
      apiName: "baseline",
      displayName: "baseline",
      pluralDisplayName: "baseline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHypothesisEvidenceLinks = defineLink({
  apiName: "hypothesisEvidenceLinks",
  one: {
    object: objRiskHypothesis,
    metadata: {
      apiName: "evidenceObservations",
      displayName: "evidenceObservations",
      pluralDisplayName: "evidenceObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmfExposureObservation,
    metadata: {
      apiName: "hypothesis",
      displayName: "hypothesis",
      pluralDisplayName: "hypothesis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelSiteSimulations = defineLink({
  apiName: "modelSiteSimulations",
  one: {
    object: objSystemDynamicsModel,
    metadata: {
      apiName: "simulatedSites",
      displayName: "simulatedSites",
      pluralDisplayName: "simulatedSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "model",
      displayName: "model",
      pluralDisplayName: "model",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "earthingAccessObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "earthingAccessObservatoryGovernedRecords",
      displayName: "earthingAccessObservatoryGovernedRecords",
      pluralDisplayName: "earthingAccessObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "earthingAccessObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "earthingAccessObservatoryDomainItems",
      displayName: "earthingAccessObservatoryDomainItems",
      pluralDisplayName: "earthingAccessObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEarthingAccessSite,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionLogEmfObservation = defineCreateObjectAction({
  objectType: objEmfExposureObservation,
  apiName: "log-emf-observation",
  displayName: "Log EMF Observation",
  description: "Append a new ambient EMF exposure measurement to the observation ledger for a given site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationId: reqStr(),
    measuredFieldStrength: reqDbl(),
    frequencyBand: reqStr(),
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
  description: "Record a low-risk public-space relief provision linked to an earthing access site.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reliefId: reqStr(),
    reliefType: reqStr(),
    durationMinutes: reqInt(),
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
  description: "Mark a contested health-claim hypothesis as reviewed with updated confidence assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hypothesisId: reqStr(),
    hypothesisStatement: reqStr(),
    confidenceLevel: reqDbl(),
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
  description: "Recalculate aggregate baseline field strength and sample count for a region from the observation ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    regionName: reqStr(),
    baselineFieldStrength: reqDbl(),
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
  description: "Execute a system-dynamics simulation run and update the lastRunAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelId: reqStr(),
    modelVersion: reqStr(),
    feedbackLoopCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
