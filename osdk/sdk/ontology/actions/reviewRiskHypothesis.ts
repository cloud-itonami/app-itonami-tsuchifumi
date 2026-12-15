import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewRiskHypothesis {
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
    evidenceLevel: {
      displayName: 'EvidenceLevel';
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
    hypothesisId: {
      displayName: 'HypothesisId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hypothesisStatement: {
      displayName: 'HypothesisStatement';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFalsifiable: {
      displayName: 'IsFalsifiable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposedTest: {
      displayName: 'ProposedTest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Update the evidence level and review timestamp for a contested health claim hypothesis.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceLevel: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hypothesisId: ActionParam.PrimitiveType<'string'>;

    readonly hypothesisStatement: ActionParam.PrimitiveType<'string'>;

    readonly isFalsifiable: ActionParam.PrimitiveType<'boolean'>;

    readonly proposedTest?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the evidence level and review timestamp for a contested health claim hypothesis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewRiskHypothesis.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewRiskHypothesis.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the evidence level and review timestamp for a contested health claim hypothesis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hypothesisId
 * @param {ActionParam.PrimitiveType<"string">} hypothesisStatement
 * @param {ActionParam.PrimitiveType<"boolean">} isFalsifiable
 * @param {ActionParam.PrimitiveType<"string">} [proposedTest]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewRiskHypothesis extends ActionDefinition<reviewRiskHypothesis.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewRiskHypothesis';
    description: 'Update the evidence level and review timestamp for a contested health claim hypothesis.';
    displayName: 'Review Risk Hypothesis';
    modifiedEntities: {
      RiskHypothesis: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewRiskHypothesis.ParamsDefinition;
    rid: 'ri.action.review-risk-hypothesis';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-risk-hypothesis';

    signatures: reviewRiskHypothesis.Signatures;
  };
  apiName: 'reviewRiskHypothesis';
  type: 'action';
  unsanitizedApiName: 'review-risk-hypothesis';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewRiskHypothesis: reviewRiskHypothesis = {
  apiName: 'reviewRiskHypothesis',
  type: 'action',
  unsanitizedApiName: 'review-risk-hypothesis',
  osdkMetadata: $osdkMetadata,
};
