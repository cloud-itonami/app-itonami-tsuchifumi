import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EarthingAccessSite } from './EarthingAccessSite.js';
import type { RegionalBaseline } from './RegionalBaseline.js';
import type { RiskHypothesis } from './RiskHypothesis.js';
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

export namespace EmfExposureObservation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hypothesisId'
    | 'instrumentModel'
    | 'isWithinBaseline'
    | 'measuredFieldStrength'
    | 'measurementBand'
    | 'observationId'
    | 'observationTimestamp'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly baseline: RegionalBaseline.ObjectSet;
    readonly evidenceObservations: $SingleLinkAccessor<RiskHypothesis>;
    readonly observations: $SingleLinkAccessor<EarthingAccessSite>;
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
     *   display name: 'HypothesisId'
     */
    readonly hypothesisId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstrumentModel'
     */
    readonly instrumentModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsWithinBaseline'
     */
    readonly isWithinBaseline: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredFieldStrength'
     */
    readonly measuredFieldStrength: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementBand'
     */
    readonly measurementBand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ObservationTimestamp'
     */
    readonly observationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmfExposureObservation, EmfExposureObservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmfExposureObservation.Props = keyof EmfExposureObservation.Props,
  > = $Osdk.Instance<EmfExposureObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmfExposureObservation.Props = keyof EmfExposureObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmfExposureObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmfExposureObservation';
  primaryKeyApiName: 'observationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmfExposureObservation.ObjectSet;
    props: EmfExposureObservation.Props;
    linksType: EmfExposureObservation.Links;
    strictProps: EmfExposureObservation.StrictProps;
    requiredProps: 'observationId';
    apiName: 'EmfExposureObservation';
    description: 'A single measurement record of ambient electromagnetic field intensity at a specific site and time, treated as a hypothesis rather than a diagnosis.';
    displayName: 'EMF Exposure Observation';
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
      baseline: $ObjectMetadata.Link<RegionalBaseline, true>;
      evidenceObservations: $ObjectMetadata.Link<RiskHypothesis, false>;
      observations: $ObjectMetadata.Link<EarthingAccessSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'observationId';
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
       *   display name: 'HypothesisId'
       */
      hypothesisId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstrumentModel'
       */
      instrumentModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsWithinBaseline'
       */
      isWithinBaseline: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredFieldStrength'
       */
      measuredFieldStrength: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementBand'
       */
      measurementBand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationTimestamp'
       */
      observationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmfExposureObservation';
    status: 'ACTIVE';
    titleProperty: 'observationId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmfExposureObservation = {
  type: 'object',
  apiName: 'EmfExposureObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'observationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmfExposureObservation',
  },
} satisfies EmfExposureObservation & { internalDoNotUseMetadata: { rid: string } } as EmfExposureObservation;
