export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6222" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-622-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco6222fisheryoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6222" as const;
export const ONTOLOGY_DISPLAY_NAME = "Inland and Coastal Waters Fishery Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 6222 (Inland and Coastal Waters Fishery Workers) covering vessel operations, quota governance, protected-zone enforcement, and bycatch reporting." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-6222-fishery-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FishingVessel": "entityId",
  "QuotaAllocation": "entityId",
  "CatchRecord": "entityId",
  "ProtectedZone": "entityId",
  "BycatchIncident": "entityId",
  "VesselOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-vessel-operation": {
    "objectType": "VesselOperation",
    "primaryKey": "entityId"
  },
  "report-bycatch-incident": {
    "objectType": "BycatchIncident",
    "primaryKey": "entityId"
  },
  "log-catch-record": {
    "objectType": "CatchRecord",
    "primaryKey": "entityId"
  },
  "update-quota-remaining": {
    "objectType": "QuotaAllocation",
    "primaryKey": "entityId"
  },
  "resolve-bycatch-incident": {
    "objectType": "BycatchIncident",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
