import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPublicSpaceRelief {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    interventionType: {
      displayName: 'InterventionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLowRisk: {
      displayName: 'IsLowRisk';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    participantCount: {
      displayName: 'ParticipantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    recordTimestamp: {
      displayName: 'RecordTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reliefRecordId: {
      displayName: 'ReliefRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Log an aggregate record of a low-risk public-space relief intervention at a monitored site.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interventionType: ActionParam.PrimitiveType<'string'>;

    readonly isLowRisk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly participantCount: ActionParam.PrimitiveType<'integer'>;

    readonly recordTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reliefRecordId: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an aggregate record of a low-risk public-space relief intervention at a monitored site.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPublicSpaceRelief.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPublicSpaceRelief.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an aggregate record of a low-risk public-space relief intervention at a monitored site.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interventionType
 * @param {ActionParam.PrimitiveType<"boolean">} [isLowRisk]
 * @param {ActionParam.PrimitiveType<"integer">} participantCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} reliefRecordId
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPublicSpaceRelief extends ActionDefinition<registerPublicSpaceRelief.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPublicSpaceRelief';
    description: 'Log an aggregate record of a low-risk public-space relief intervention at a monitored site.';
    displayName: 'Register Public Space Relief';
    modifiedEntities: {
      PublicSpaceReliefRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPublicSpaceRelief.ParamsDefinition;
    rid: 'ri.action.register-public-space-relief';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-public-space-relief';

    signatures: registerPublicSpaceRelief.Signatures;
  };
  apiName: 'registerPublicSpaceRelief';
  type: 'action';
  unsanitizedApiName: 'register-public-space-relief';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPublicSpaceRelief: registerPublicSpaceRelief = {
  apiName: 'registerPublicSpaceRelief',
  type: 'action',
  unsanitizedApiName: 'register-public-space-relief',
  osdkMetadata: $osdkMetadata,
};
