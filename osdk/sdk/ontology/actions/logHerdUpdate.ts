import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHerdUpdate {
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
    entityId: {
      displayName: 'EntityId';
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
    headCount: {
      displayName: 'HeadCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    herdName: {
      displayName: 'HerdName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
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
    welfareScore: {
      displayName: 'WelfareScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Record a new headcount or welfare score update for a herd.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headCount: ActionParam.PrimitiveType<'integer'>;

    readonly herdName: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly welfareScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new headcount or welfare score update for a herd.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHerdUpdate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHerdUpdate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new headcount or welfare score update for a herd.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} headCount
 * @param {ActionParam.PrimitiveType<"string">} herdName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} welfareScore
 */
export interface logHerdUpdate extends ActionDefinition<logHerdUpdate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHerdUpdate';
    description: 'Record a new headcount or welfare score update for a herd.';
    displayName: 'Log Herd Update';
    modifiedEntities: {
      HerdRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHerdUpdate.ParamsDefinition;
    rid: 'ri.action.log-herd-update';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-herd-update';

    signatures: logHerdUpdate.Signatures;
  };
  apiName: 'logHerdUpdate';
  type: 'action';
  unsanitizedApiName: 'log-herd-update';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHerdUpdate: logHerdUpdate = {
  apiName: 'logHerdUpdate',
  type: 'action',
  unsanitizedApiName: 'log-herd-update',
  osdkMetadata: $osdkMetadata,
};
