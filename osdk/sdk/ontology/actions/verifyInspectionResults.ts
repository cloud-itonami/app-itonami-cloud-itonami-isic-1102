import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyInspectionResults {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abvPercent: {
      displayName: 'AbvPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    grapeVariety: {
      displayName: 'GrapeVariety';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    residualSugarGramsPerLiter: {
      displayName: 'ResidualSugarGramsPerLiter';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    so2ResidueMgL: {
      displayName: 'So2ResidueMgL';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    vintageYear: {
      displayName: 'VintageYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    volatileAcidityPh: {
      displayName: 'VolatileAcidityPh';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records ABV, residual sugar, volatile acidity, SO2 residue, fill volume, and vintage percent inspection results and marks the evidence checklist complete.
   */
  export interface Params {
    readonly abvPercent: ActionParam.PrimitiveType<'double'>;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grapeVariety: ActionParam.PrimitiveType<'string'>;

    readonly residualSugarGramsPerLiter?: ActionParam.PrimitiveType<'double'> | null;

    readonly so2ResidueMgL?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vintageYear: ActionParam.PrimitiveType<'integer'>;

    readonly volatileAcidityPh?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records ABV, residual sugar, volatile acidity, SO2 residue, fill volume, and vintage percent inspection results and marks the evidence checklist complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyInspectionResults.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyInspectionResults.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records ABV, residual sugar, volatile acidity, SO2 residue, fill volume, and vintage percent inspection results and marks the evidence checklist complete.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} abvPercent
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grapeVariety
 * @param {ActionParam.PrimitiveType<"double">} [residualSugarGramsPerLiter]
 * @param {ActionParam.PrimitiveType<"double">} [so2ResidueMgL]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} vintageYear
 * @param {ActionParam.PrimitiveType<"double">} [volatileAcidityPh]
 */
export interface verifyInspectionResults extends ActionDefinition<verifyInspectionResults.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyInspectionResults';
    description: 'Records ABV, residual sugar, volatile acidity, SO2 residue, fill volume, and vintage percent inspection results and marks the evidence checklist complete.';
    displayName: 'Verify Inspection Results';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyInspectionResults.ParamsDefinition;
    rid: 'ri.action.verify-inspection-results';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-inspection-results';

    signatures: verifyInspectionResults.Signatures;
  };
  apiName: 'verifyInspectionResults';
  type: 'action';
  unsanitizedApiName: 'verify-inspection-results';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyInspectionResults: verifyInspectionResults = {
  apiName: 'verifyInspectionResults',
  type: 'action',
  unsanitizedApiName: 'verify-inspection-results',
  osdkMetadata: $osdkMetadata,
};
