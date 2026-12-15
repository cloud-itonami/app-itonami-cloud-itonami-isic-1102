import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
import type { EquipmentMaintenanceRecord } from './EquipmentMaintenanceRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FermentationTank {
  export type PropertyKeys =
    | 'batchId'
    | 'capacityLiters'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastMaintenanceDate'
    | 'operationalStatus'
    | 'requiresCalibration'
    | 'tankId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly batchesUsingTank: $SingleLinkAccessor<ProductionBatch>;
    readonly maintenanceRecords: EquipmentMaintenanceRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapacityLiters'
     */
    readonly capacityLiters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceDate'
     */
    readonly lastMaintenanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresCalibration'
     */
    readonly requiresCalibration: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TankId'
     */
    readonly tankId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FermentationTank, FermentationTank.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FermentationTank.Props = keyof FermentationTank.Props,
  > = $Osdk.Instance<FermentationTank, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FermentationTank.Props = keyof FermentationTank.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FermentationTank extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FermentationTank';
  primaryKeyApiName: 'tankId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FermentationTank.ObjectSet;
    props: FermentationTank.Props;
    linksType: FermentationTank.Links;
    strictProps: FermentationTank.StrictProps;
    requiredProps: 'tankId';
    apiName: 'FermentationTank';
    description: 'A physical fermentation vessel used during primary or malolactic fermentation, tracked for maintenance scheduling and operational status.';
    displayName: 'Fermentation Tank';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      batchesUsingTank: $ObjectMetadata.Link<ProductionBatch, false>;
      maintenanceRecords: $ObjectMetadata.Link<EquipmentMaintenanceRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tankId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapacityLiters'
       */
      capacityLiters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceDate'
       */
      lastMaintenanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresCalibration'
       */
      requiresCalibration: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TankId'
       */
      tankId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FermentationTank';
    status: 'ACTIVE';
    titleProperty: 'tankId';
    type: 'object';
    visibility: undefined;
  };
}

export const FermentationTank = {
  type: 'object',
  apiName: 'FermentationTank',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tankId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FermentationTank',
  },
} satisfies FermentationTank & { internalDoNotUseMetadata: { rid: string } } as FermentationTank;
