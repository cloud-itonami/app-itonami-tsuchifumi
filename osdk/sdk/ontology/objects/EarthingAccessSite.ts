import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmfExposureObservation } from './EmfExposureObservation.js';
import type { SystemDynamicsModel } from './SystemDynamicsModel.js';
import type { PublicSpaceReliefRecord } from './PublicSpaceReliefRecord.js';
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

export namespace EarthingAccessSite {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPubliclyAccessible'
    | 'lastVerified'
    | 'latitude'
    | 'longitude'
    | 'modelId'
    | 'siteId'
    | 'siteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly models: $SingleLinkAccessor<SystemDynamicsModel>;
    readonly site: EmfExposureObservation.ObjectSet;
    readonly siteViaReliefSiteRecord: PublicSpaceReliefRecord.ObjectSet;
  }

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
     *   display name: 'IsPubliclyAccessible'
     */
    readonly isPubliclyAccessible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerified'
     */
    readonly lastVerified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Latitude'
     */
    readonly latitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Longitude'
     */
    readonly longitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelId'
     */
    readonly modelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EarthingAccessSite, EarthingAccessSite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EarthingAccessSite.Props = keyof EarthingAccessSite.Props,
  > = $Osdk.Instance<EarthingAccessSite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EarthingAccessSite.Props = keyof EarthingAccessSite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EarthingAccessSite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EarthingAccessSite';
  primaryKeyApiName: 'siteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EarthingAccessSite.ObjectSet;
    props: EarthingAccessSite.Props;
    linksType: EarthingAccessSite.Links;
    strictProps: EarthingAccessSite.StrictProps;
    requiredProps: 'siteId';
    apiName: 'EarthingAccessSite';
    description: 'A physical location where earthing (ground connection) access is available or monitored, such as a park, beach, or institutional campus.';
    displayName: 'Earthing Access Site';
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
      models: $ObjectMetadata.Link<SystemDynamicsModel, false>;
      site: $ObjectMetadata.Link<EmfExposureObservation, true>;
      siteViaReliefSiteRecord: $ObjectMetadata.Link<PublicSpaceReliefRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'siteId';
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
       *   display name: 'IsPubliclyAccessible'
       */
      isPubliclyAccessible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerified'
       */
      lastVerified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Latitude'
       */
      latitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Longitude'
       */
      longitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelId'
       */
      modelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EarthingAccessSite';
    status: 'ACTIVE';
    titleProperty: 'siteId';
    type: 'object';
    visibility: undefined;
  };
}

export const EarthingAccessSite = {
  type: 'object',
  apiName: 'EarthingAccessSite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'siteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EarthingAccessSite',
  },
} satisfies EarthingAccessSite & { internalDoNotUseMetadata: { rid: string } } as EarthingAccessSite;
