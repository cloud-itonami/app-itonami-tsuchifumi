import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeRegionalBaseline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    asOfTimestamp: {
      displayName: 'AsOfTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    baselineId: {
      displayName: 'BaselineId';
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
    meanFieldStrength: {
      displayName: 'MeanFieldStrength';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleCount: {
      displayName: 'SampleCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stdDeviation: {
      displayName: 'StdDeviation';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Recalculate the aggregate statistical baseline for a region from the latest observation ledger.
   */
  export interface Params {
    readonly asOfTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly baselineId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meanFieldStrength: ActionParam.PrimitiveType<'double'>;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly sampleCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stdDeviation: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculate the aggregate statistical baseline for a region from the latest observation ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeRegionalBaseline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeRegionalBaseline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculate the aggregate statistical baseline for a region from the latest observation ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [asOfTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} baselineId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} meanFieldStrength
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"integer">} [sampleCount]
 * @param {ActionParam.PrimitiveType<"double">} stdDeviation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeRegionalBaseline extends ActionDefinition<recomputeRegionalBaseline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeRegionalBaseline';
    description: 'Recalculate the aggregate statistical baseline for a region from the latest observation ledger.';
    displayName: 'Recompute Regional Baseline';
    modifiedEntities: {
      RegionalBaseline: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeRegionalBaseline.ParamsDefinition;
    rid: 'ri.action.recompute-regional-baseline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-regional-baseline';

    signatures: recomputeRegionalBaseline.Signatures;
  };
  apiName: 'recomputeRegionalBaseline';
  type: 'action';
  unsanitizedApiName: 'recompute-regional-baseline';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeRegionalBaseline: recomputeRegionalBaseline = {
  apiName: 'recomputeRegionalBaseline',
  type: 'action',
  unsanitizedApiName: 'recompute-regional-baseline',
  osdkMetadata: $osdkMetadata,
};
