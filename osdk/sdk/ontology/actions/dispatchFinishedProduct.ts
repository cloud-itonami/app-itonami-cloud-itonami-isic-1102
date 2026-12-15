import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchFinishedProduct {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationRegion: {
      displayName: 'DestinationRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    exciseTaxClass: {
      displayName: 'ExciseTaxClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    logisticsId: {
      displayName: 'LogisticsId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedDate: {
      displayName: 'ShippedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sulfiteLabelVerified: {
      displayName: 'SulfiteLabelVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates a logistics record for a batch of finished wine, assigning destination region, excise tax class, and verifying sulfite labeling.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationRegion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly exciseTaxClass: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsId: ActionParam.PrimitiveType<'string'>;

    readonly shippedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sulfiteLabelVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a logistics record for a batch of finished wine, assigning destination region, excise tax class, and verifying sulfite labeling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchFinishedProduct.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchFinishedProduct.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a logistics record for a batch of finished wine, assigning destination region, excise tax class, and verifying sulfite labeling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationRegion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} exciseTaxClass
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logisticsId
 * @param {ActionParam.PrimitiveType<"timestamp">} shippedDate
 * @param {ActionParam.PrimitiveType<"boolean">} [sulfiteLabelVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchFinishedProduct extends ActionDefinition<dispatchFinishedProduct.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchFinishedProduct';
    description: 'Creates a logistics record for a batch of finished wine, assigning destination region, excise tax class, and verifying sulfite labeling.';
    displayName: 'Dispatch Finished Product';
    modifiedEntities: {
      FinishedProductLogistics: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchFinishedProduct.ParamsDefinition;
    rid: 'ri.action.dispatch-finished-product';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-finished-product';

    signatures: dispatchFinishedProduct.Signatures;
  };
  apiName: 'dispatchFinishedProduct';
  type: 'action';
  unsanitizedApiName: 'dispatch-finished-product';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchFinishedProduct: dispatchFinishedProduct = {
  apiName: 'dispatchFinishedProduct',
  type: 'action',
  unsanitizedApiName: 'dispatch-finished-product',
  osdkMetadata: $osdkMetadata,
};
