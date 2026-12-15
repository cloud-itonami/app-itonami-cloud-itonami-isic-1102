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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-1102 under ADR-2608130100 and ADR-0093.",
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

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single wine production batch tracked from grape intake through fermentation, pressing, aging, blending, and bottling, carrying ABV, vintage, and evidence-checklist data.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    grapeVariety: str(),
    vintageYear: int(),
    abvPercent: dbl(),
    residualSugarGramsPerLiter: dbl(),
    volatileAcidityPh: dbl(),
    so2ResidueMgL: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFermentationTank = defineObject({
  apiName: "FermentationTank",
  displayName: "Fermentation Tank",
  pluralDisplayName: "Fermentation Tanks",
  description: "A physical fermentation vessel used during primary or malolactic fermentation, tracked for maintenance scheduling and operational status.",
  primaryKeyPropertyApiName: "tankId",
  titlePropertyApiName: "tankId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tankId: str(),
    capacityLiters: dbl(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    requiresCalibration: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBottlingLine = defineObject({
  apiName: "BottlingLine",
  displayName: "Bottling Line",
  pluralDisplayName: "Bottling Lines",
  description: "A bottling production line used for filling, capping, and labeling finished wine products, with maintenance and throughput tracking.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    throughputBottlesPerHour: int(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    labelingCompliant: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "An append-only record of maintenance activity performed on fermentation tanks or bottling lines, including scheduling and completion data.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    maintenanceType: str(),
    notes: str(),
    tankId: str(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the audit ledger recording state transitions, Governor decisions, and advisory actions for compliance traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorIdentity: str(),
    payloadHash: str(),
    occurredAt: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductLogistics = defineObject({
  apiName: "FinishedProductLogistics",
  displayName: "Finished Product Logistics",
  pluralDisplayName: "Finished Product Logisticses",
  description: "A logistics record for a batch of finished wine ready for distribution, tracking shipping, storage, and excise-classification status.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    destinationRegion: str(),
    exciseTaxClass: str(),
    shippedDate: ts(),
    sulfiteLabelVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchUsesFermentationTank = defineLink({
  apiName: "batchUsesFermentationTank",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "tanksUsed",
      displayName: "tanksUsed",
      pluralDisplayName: "tanksUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFermentationTank,
    metadata: {
      apiName: "batchesUsingTank",
      displayName: "batchesUsingTank",
      pluralDisplayName: "batchesUsingTank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchBottledOnLine = defineLink({
  apiName: "batchBottledOnLine",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "bottlingLinesUsed",
      displayName: "bottlingLinesUsed",
      pluralDisplayName: "bottlingLinesUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBottlingLine,
    metadata: {
      apiName: "batchesBottledOnLine",
      displayName: "batchesBottledOnLine",
      pluralDisplayName: "batchesBottledOnLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentHasMaintenanceRecord = defineLink({
  apiName: "equipmentHasMaintenanceRecord",
  one: {
    object: objFermentationTank,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "equipmentMaintained",
      displayName: "equipmentMaintained",
      pluralDisplayName: "equipmentMaintained",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tankId",
});

export const linkBottlingLineHasMaintenanceRecord = defineLink({
  apiName: "bottlingLineHasMaintenanceRecord",
  one: {
    object: objBottlingLine,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "equipmentMaintainedRef4",
      displayName: "equipmentMaintainedRef4",
      pluralDisplayName: "equipmentMaintainedRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkBatchHasAuditLedgerEntries = defineLink({
  apiName: "batchHasAuditLedgerEntries",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "batchAudited",
      displayName: "batchAudited",
      pluralDisplayName: "batchAudited",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionLogGrapeIntake = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-grape-intake",
  displayName: "Log Grape Intake",
  description: "Creates or updates a production batch record with initial grape intake data including variety, vintage year, and intake weight.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    grapeVariety: reqStr(),
    vintageYear: reqInt(),
    abvPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFermentationParameters = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "record-fermentation-parameters",
  displayName: "Record Fermentation Parameters",
  description: "Updates a production batch with fermentation parameters such as temperature, yeast strain, and fermentation duration.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    grapeVariety: reqStr(),
    vintageYear: reqInt(),
    abvPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates a new maintenance record for a fermentation tank or bottling line with a scheduled date and maintenance type.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    maintenanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "complete-equipment-maintenance",
  displayName: "Complete Equipment Maintenance",
  description: "Marks an existing maintenance record as completed, recording the completion date and technician notes.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    maintenanceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyInspectionResults = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "verify-inspection-results",
  displayName: "Verify Inspection Results",
  description: "Records ABV, residual sugar, volatile acidity, SO2 residue, fill volume, and vintage percent inspection results and marks the evidence checklist complete.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    grapeVariety: reqStr(),
    vintageYear: reqInt(),
    abvPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchFinishedProduct = defineCreateObjectAction({
  objectType: objFinishedProductLogistics,
  apiName: "dispatch-finished-product",
  displayName: "Dispatch Finished Product",
  description: "Creates a logistics record for a batch of finished wine, assigning destination region, excise tax class, and verifying sulfite labeling.",
  status: "active",
  parameterConfiguration: {
    logisticsId: reqStr(),
    destinationRegion: reqStr(),
    exciseTaxClass: reqStr(),
    shippedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
