import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateQuotaRemaining {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedKg: {
      displayName: 'AllocatedKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    quotaCode: {
      displayName: 'QuotaCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remainingKg: {
      displayName: 'RemainingKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
      multiplicity: false;
      nullable: false;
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
    validFrom: {
      displayName: 'ValidFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validTo: {
      displayName: 'ValidTo';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Deduct logged catch weight from the remaining quota allocation for the specified species.
   */
  export interface Params {
    readonly allocatedKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quotaCode: ActionParam.PrimitiveType<'string'>;

    readonly remainingKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validTo?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deduct logged catch weight from the remaining quota allocation for the specified species.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateQuotaRemaining.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateQuotaRemaining.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deduct logged catch weight from the remaining quota allocation for the specified species.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} quotaCode
 * @param {ActionParam.PrimitiveType<"double">} [remainingKg]
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validTo]
 */
export interface updateQuotaRemaining extends ActionDefinition<updateQuotaRemaining.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateQuotaRemaining';
    description: 'Deduct logged catch weight from the remaining quota allocation for the specified species.';
    displayName: 'Update Quota Remaining';
    modifiedEntities: {
      QuotaAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: updateQuotaRemaining.ParamsDefinition;
    rid: 'ri.action.update-quota-remaining';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-quota-remaining';

    signatures: updateQuotaRemaining.Signatures;
  };
  apiName: 'updateQuotaRemaining';
  type: 'action';
  unsanitizedApiName: 'update-quota-remaining';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateQuotaRemaining: updateQuotaRemaining = {
  apiName: 'updateQuotaRemaining',
  type: 'action',
  unsanitizedApiName: 'update-quota-remaining',
  osdkMetadata: $osdkMetadata,
};
