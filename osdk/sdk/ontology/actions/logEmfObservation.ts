import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEmfObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hypothesisId: {
      displayName: 'HypothesisId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    instrumentModel: {
      displayName: 'InstrumentModel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isWithinBaseline: {
      displayName: 'IsWithinBaseline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredFieldStrength: {
      displayName: 'MeasuredFieldStrength';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementBand: {
      displayName: 'MeasurementBand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationTimestamp: {
      displayName: 'ObservationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siteId: {
      displayName: 'SiteId';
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
   * Record a new ambient EMF exposure measurement at a monitored site, tagged as a hypothesis-grade observation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hypothesisId?: ActionParam.PrimitiveType<'string'> | null;

    readonly instrumentModel?: ActionParam.PrimitiveType<'string'> | null;

    readonly isWithinBaseline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredFieldStrength: ActionParam.PrimitiveType<'double'>;

    readonly measurementBand: ActionParam.PrimitiveType<'string'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly observationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new ambient EMF exposure measurement at a monitored site, tagged as a hypothesis-grade observation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEmfObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEmfObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new ambient EMF exposure measurement at a monitored site, tagged as a hypothesis-grade observation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hypothesisId]
 * @param {ActionParam.PrimitiveType<"string">} [instrumentModel]
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinBaseline]
 * @param {ActionParam.PrimitiveType<"double">} measuredFieldStrength
 * @param {ActionParam.PrimitiveType<"string">} measurementBand
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"timestamp">} observationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEmfObservation extends ActionDefinition<logEmfObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEmfObservation';
    description: 'Record a new ambient EMF exposure measurement at a monitored site, tagged as a hypothesis-grade observation.';
    displayName: 'Log EMF Observation';
    modifiedEntities: {
      EmfExposureObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: logEmfObservation.ParamsDefinition;
    rid: 'ri.action.log-emf-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-emf-observation';

    signatures: logEmfObservation.Signatures;
  };
  apiName: 'logEmfObservation';
  type: 'action';
  unsanitizedApiName: 'log-emf-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEmfObservation: logEmfObservation = {
  apiName: 'logEmfObservation',
  type: 'action',
  unsanitizedApiName: 'log-emf-observation',
  osdkMetadata: $osdkMetadata,
};
