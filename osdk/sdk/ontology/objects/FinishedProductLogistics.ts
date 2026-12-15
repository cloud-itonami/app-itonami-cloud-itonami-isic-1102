import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace FinishedProductLogistics {
  export type PropertyKeys =
    | 'createdAt'
    | 'destinationRegion'
    | 'egressPermitted'
    | 'exciseTaxClass'
    | 'executionMode'
    | 'governanceStatus'
    | 'logisticsId'
    | 'shippedDate'
    | 'sulfiteLabelVerified'
    | 'updatedAt'
    | 'validationDigest';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationRegion'
     */
    readonly destinationRegion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExciseTaxClass'
     */
    readonly exciseTaxClass: $PropType['string'] | undefined;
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
     *   display name: 'LogisticsId'
     */
    readonly logisticsId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ShippedDate'
     */
    readonly shippedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SulfiteLabelVerified'
     */
    readonly sulfiteLabelVerified: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FinishedProductLogistics, FinishedProductLogistics.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductLogistics.Props = keyof FinishedProductLogistics.Props,
  > = $Osdk.Instance<FinishedProductLogistics, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FinishedProductLogistics.Props = keyof FinishedProductLogistics.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FinishedProductLogistics extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FinishedProductLogistics';
  primaryKeyApiName: 'logisticsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FinishedProductLogistics.ObjectSet;
    props: FinishedProductLogistics.Props;
    linksType: FinishedProductLogistics.Links;
    strictProps: FinishedProductLogistics.StrictProps;
    requiredProps: 'logisticsId';
    apiName: 'FinishedProductLogistics';
    description: 'A logistics record for a batch of finished wine ready for distribution, tracking shipping, storage, and excise-classification status.';
    displayName: 'Finished Product Logistics';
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
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'logisticsId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationRegion'
       */
      destinationRegion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExciseTaxClass'
       */
      exciseTaxClass: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LogisticsId'
       */
      logisticsId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShippedDate'
       */
      shippedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SulfiteLabelVerified'
       */
      sulfiteLabelVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.FinishedProductLogistics';
    status: 'ACTIVE';
    titleProperty: 'logisticsId';
    type: 'object';
    visibility: undefined;
  };
}

export const FinishedProductLogistics = {
  type: 'object',
  apiName: 'FinishedProductLogistics',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logisticsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FinishedProductLogistics',
  },
} satisfies FinishedProductLogistics & { internalDoNotUseMetadata: { rid: string } } as FinishedProductLogistics;
