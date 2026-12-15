import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSystemDynamicsSimulation {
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
    feedbackLoopCount: {
      displayName: 'FeedbackLoopCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSimulationRun: {
      displayName: 'LastSimulationRun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    modelId: {
      displayName: 'ModelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelName: {
      displayName: 'ModelName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    simulationHorizonDays: {
      displayName: 'SimulationHorizonDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Execute a simulation run of the system dynamics model over the configured time horizon.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedbackLoopCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSimulationRun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly modelId: ActionParam.PrimitiveType<'string'>;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly simulationHorizonDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a simulation run of the system dynamics model over the configured time horizon.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSystemDynamicsSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSystemDynamicsSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a simulation run of the system dynamics model over the configured time horizon.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} feedbackLoopCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCalibrated
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSimulationRun]
 * @param {ActionParam.PrimitiveType<"string">} modelId
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"integer">} [simulationHorizonDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSystemDynamicsSimulation extends ActionDefinition<runSystemDynamicsSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSystemDynamicsSimulation';
    description: 'Execute a simulation run of the system dynamics model over the configured time horizon.';
    displayName: 'Run System Dynamics Simulation';
    modifiedEntities: {
      SystemDynamicsModel: {
        created: true;
        modified: false;
      };
    };
    parameters: runSystemDynamicsSimulation.ParamsDefinition;
    rid: 'ri.action.run-system-dynamics-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-system-dynamics-simulation';

    signatures: runSystemDynamicsSimulation.Signatures;
  };
  apiName: 'runSystemDynamicsSimulation';
  type: 'action';
  unsanitizedApiName: 'run-system-dynamics-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSystemDynamicsSimulation: runSystemDynamicsSimulation = {
  apiName: 'runSystemDynamicsSimulation',
  type: 'action',
  unsanitizedApiName: 'run-system-dynamics-simulation',
  osdkMetadata: $osdkMetadata,
};
