import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeEquipmentMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lineId: {
      displayName: 'LineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maintenanceId: {
      displayName: 'MaintenanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maintenanceType: {
      displayName: 'MaintenanceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tankId: {
      displayName: 'TankId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks an existing maintenance record as completed, recording the completion date and technician notes.
   */
  export interface Params {
    readonly completedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly maintenanceId: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceType: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tankId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an existing maintenance record as completed, recording the completion date and technician notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeEquipmentMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeEquipmentMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an existing maintenance record as completed, recording the completion date and technician notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [lineId]
 * @param {ActionParam.PrimitiveType<"string">} maintenanceId
 * @param {ActionParam.PrimitiveType<"string">} maintenanceType
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} [tankId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeEquipmentMaintenance extends ActionDefinition<completeEquipmentMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeEquipmentMaintenance';
    description: 'Marks an existing maintenance record as completed, recording the completion date and technician notes.';
    displayName: 'Complete Equipment Maintenance';
    modifiedEntities: {
      EquipmentMaintenanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeEquipmentMaintenance.ParamsDefinition;
    rid: 'ri.action.complete-equipment-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-equipment-maintenance';

    signatures: completeEquipmentMaintenance.Signatures;
  };
  apiName: 'completeEquipmentMaintenance';
  type: 'action';
  unsanitizedApiName: 'complete-equipment-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeEquipmentMaintenance: completeEquipmentMaintenance = {
  apiName: 'completeEquipmentMaintenance',
  type: 'action',
  unsanitizedApiName: 'complete-equipment-maintenance',
  osdkMetadata: $osdkMetadata,
};
