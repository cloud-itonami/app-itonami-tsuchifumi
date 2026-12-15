import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmfExposureObservation } from './EmfExposureObservation.js';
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

export namespace RiskHypothesis {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceLevel'
    | 'executionMode'
    | 'governanceStatus'
    | 'hypothesisId'
    | 'hypothesisStatement'
    | 'isFalsifiable'
    | 'proposedTest'
    | 'reviewTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hypothesis: EmfExposureObservation.ObjectSet;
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
     *   display name: 'EvidenceLevel'
     */
    readonly evidenceLevel: $PropType['string'] | undefined;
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
    readonly hypothesisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HypothesisStatement'
     */
    readonly hypothesisStatement: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFalsifiable'
     */
    readonly isFalsifiable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedTest'
     */
    readonly proposedTest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewTimestamp'
     */
    readonly reviewTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RiskHypothesis, RiskHypothesis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiskHypothesis.Props = keyof RiskHypothesis.Props,
  > = $Osdk.Instance<RiskHypothesis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiskHypothesis.Props = keyof RiskHypothesis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RiskHypothesis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RiskHypothesis';
  primaryKeyApiName: 'hypothesisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RiskHypothesis.ObjectSet;
    props: RiskHypothesis.Props;
    linksType: RiskHypothesis.Links;
    strictProps: RiskHypothesis.StrictProps;
    requiredProps: 'hypothesisId';
    apiName: 'RiskHypothesis';
    description: 'A contested health claim or risk hypothesis recorded as a testable proposition, never as a diagnosis or product recommendation.';
    displayName: 'Risk Hypothesis';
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
      hypothesis: $ObjectMetadata.Link<EmfExposureObservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hypothesisId';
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
       *   display name: 'EvidenceLevel'
       */
      evidenceLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
      hypothesisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HypothesisStatement'
       */
      hypothesisStatement: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFalsifiable'
       */
      isFalsifiable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedTest'
       */
      proposedTest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewTimestamp'
       */
      reviewTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.RiskHypothesis';
    status: 'ACTIVE';
    titleProperty: 'hypothesisId';
    type: 'object';
    visibility: undefined;
  };
}

export const RiskHypothesis = {
  type: 'object',
  apiName: 'RiskHypothesis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hypothesisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RiskHypothesis',
  },
} satisfies RiskHypothesis & { internalDoNotUseMetadata: { rid: string } } as RiskHypothesis;
