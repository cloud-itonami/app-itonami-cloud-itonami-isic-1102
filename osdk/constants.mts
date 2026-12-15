export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1102" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-110-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.winemanufacturingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1102" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wine Manufacturing Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for autonomous, compliant coordination of wine-manufacturing plant operations from grape intake through bottling and finished-product logistics, with sealed LLM advisory, independent Gover" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wine-manufacturing-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "FermentationTank": "tankId",
  "BottlingLine": "lineId",
  "EquipmentMaintenanceRecord": "maintenanceId",
  "AuditLedgerEntry": "entryId",
  "FinishedProductLogistics": "logisticsId"
} as const;
export const ACTION_BINDINGS = {
  "log-grape-intake": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "record-fermentation-parameters": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "complete-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "verify-inspection-results": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "dispatch-finished-product": {
    "objectType": "FinishedProductLogistics",
    "primaryKey": "logisticsId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
