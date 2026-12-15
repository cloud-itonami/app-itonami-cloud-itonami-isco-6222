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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6222 under ADR-2608130100 and ADR-0093.",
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

export const objFishingVessel = defineObject({
  apiName: "FishingVessel",
  displayName: "Fishing Vessel",
  pluralDisplayName: "Fishing Vessels",
  description: "A registered fishing vessel operating in inland or coastal waters under ISCO-08 6222.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselName: str(),
    registrationNumber: str(),
    homePort: str(),
    maxCatchCapacityKg: dbl(),
    isActive: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQuotaAllocation = defineObject({
  apiName: "QuotaAllocation",
  displayName: "Quota Allocation",
  pluralDisplayName: "Quota Allocations",
  description: "A legal quota allocation assigned to a vessel or fleet for a given period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    quotaCode: str(),
    speciesCode: str(),
    allocatedKg: dbl(),
    remainingKg: dbl(),
    validFrom: ts(),
    validTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatchRecord = defineObject({
  apiName: "CatchRecord",
  displayName: "Catch Record",
  pluralDisplayName: "Catch Records",
  description: "A logged catch event by a vessel, subject to quota and zone invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catchWeightKg: dbl(),
    speciesCode: str(),
    zoneCode: str(),
    catchTimestamp: ts(),
    isBycatch: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProtectedZone = defineObject({
  apiName: "ProtectedZone",
  displayName: "Protected Zone",
  pluralDisplayName: "Protected Zones",
  description: "A marine zone designated as protected for species conservation; catches are excluded.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    zoneName: str(),
    designatedDate: ts(),
    protectedSpeciesCodes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBycatchIncident = defineObject({
  apiName: "BycatchIncident",
  displayName: "Bycatch Incident",
  pluralDisplayName: "Bycatch Incidents",
  description: "A reported bycatch event requiring human sign-off and escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentDescription: str(),
    reportedBy: str(),
    incidentTimestamp: ts(),
    requiresHumanApproval: bool(),
    resolutionStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselOperation = defineObject({
  apiName: "VesselOperation",
  displayName: "Vessel Operation",
  pluralDisplayName: "Vessel Operations",
  description: "A proposed or approved fishing operation for a vessel, gated by the FisheryGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationPlan: str(),
    proposedCatchKg: dbl(),
    status: str(),
    approvalTimestamp: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselHasQuotaAllocation = defineLink({
  apiName: "vesselHasQuotaAllocation",
  one: {
    object: objFishingVessel,
    metadata: {
      apiName: "quotaAllocations",
      displayName: "quotaAllocations",
      pluralDisplayName: "quotaAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuotaAllocation,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselProducedCatchRecord = defineLink({
  apiName: "vesselProducedCatchRecord",
  one: {
    object: objFishingVessel,
    metadata: {
      apiName: "catchRecords",
      displayName: "catchRecords",
      pluralDisplayName: "catchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatchRecord,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatchRecordOccurredInZone = defineLink({
  apiName: "catchRecordOccurredInZone",
  one: {
    object: objCatchRecord,
    metadata: {
      apiName: "protectedZones",
      displayName: "protectedZones",
      pluralDisplayName: "protectedZones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProtectedZone,
    metadata: {
      apiName: "catchRecord",
      displayName: "catchRecord",
      pluralDisplayName: "catchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselConductsOperation = defineLink({
  apiName: "vesselConductsOperation",
  one: {
    object: objFishingVessel,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselOperation,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationGeneratedBycatchIncident = defineLink({
  apiName: "operationGeneratedBycatchIncident",
  one: {
    object: objVesselOperation,
    metadata: {
      apiName: "bycatchIncidents",
      displayName: "bycatchIncidents",
      pluralDisplayName: "bycatchIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBycatchIncident,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveVesselOperation = defineCreateObjectAction({
  objectType: objVesselOperation,
  apiName: "approve-vessel-operation",
  displayName: "Approve Vessel Operation",
  description: "Approve a proposed vessel operation after quota ceiling and protected-zone exclusion checks pass. Always escalates to human sign-off.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationPlan: reqStr(),
    proposedCatchKg: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportBycatchIncident = defineCreateObjectAction({
  objectType: objBycatchIncident,
  apiName: "report-bycatch-incident",
  displayName: "Report Bycatch Incident",
  description: "File a new bycatch incident report. Always escalates to human sign-off regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentDescription: reqStr(),
    reportedBy: reqStr(),
    incidentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogCatchRecord = defineCreateObjectAction({
  objectType: objCatchRecord,
  apiName: "log-catch-record",
  displayName: "Log Catch Record",
  description: "Record a catch event against a vessel, enforcing quota ceiling and protected-zone exclusion invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catchWeightKg: reqDbl(),
    speciesCode: reqStr(),
    zoneCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateQuotaRemaining = defineCreateObjectAction({
  objectType: objQuotaAllocation,
  apiName: "update-quota-remaining",
  displayName: "Update Quota Remaining",
  description: "Deduct logged catch weight from the remaining quota allocation for the specified species.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    quotaCode: reqStr(),
    speciesCode: reqStr(),
    allocatedKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveBycatchIncident = defineCreateObjectAction({
  objectType: objBycatchIncident,
  apiName: "resolve-bycatch-incident",
  displayName: "Resolve Bycatch Incident",
  description: "Mark a bycatch incident as resolved after human review and corrective action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentDescription: reqStr(),
    reportedBy: reqStr(),
    incidentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
