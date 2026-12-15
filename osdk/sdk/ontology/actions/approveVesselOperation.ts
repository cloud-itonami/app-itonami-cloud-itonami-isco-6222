import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveVesselOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    operationPlan: {
      displayName: 'OperationPlan';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedCatchKg: {
      displayName: 'ProposedCatchKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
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
  };

  /**
   * Approve a proposed vessel operation after quota ceiling and protected-zone exclusion checks pass. Always escalates to human sign-off.
   */
  export interface Params {
    readonly approvalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationPlan: ActionParam.PrimitiveType<'string'>;

    readonly proposedCatchKg: ActionParam.PrimitiveType<'double'>;

    readonly requiresHumanApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a proposed vessel operation after quota ceiling and protected-zone exclusion checks pass. Always escalates to human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveVesselOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveVesselOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a proposed vessel operation after quota ceiling and protected-zone exclusion checks pass. Always escalates to human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationPlan
 * @param {ActionParam.PrimitiveType<"double">} proposedCatchKg
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanApproval]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveVesselOperation extends ActionDefinition<approveVesselOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveVesselOperation';
    description: 'Approve a proposed vessel operation after quota ceiling and protected-zone exclusion checks pass. Always escalates to human sign-off.';
    displayName: 'Approve Vessel Operation';
    modifiedEntities: {
      VesselOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveVesselOperation.ParamsDefinition;
    rid: 'ri.action.approve-vessel-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-vessel-operation';

    signatures: approveVesselOperation.Signatures;
  };
  apiName: 'approveVesselOperation';
  type: 'action';
  unsanitizedApiName: 'approve-vessel-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveVesselOperation: approveVesselOperation = {
  apiName: 'approveVesselOperation',
  type: 'action',
  unsanitizedApiName: 'approve-vessel-operation',
  osdkMetadata: $osdkMetadata,
};
