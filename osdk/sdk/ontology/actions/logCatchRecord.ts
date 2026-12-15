import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logCatchRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catchTimestamp: {
      displayName: 'CatchTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    catchWeightKg: {
      displayName: 'CatchWeightKg';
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
    isBycatch: {
      displayName: 'IsBycatch';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    zoneCode: {
      displayName: 'ZoneCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a catch event against a vessel, enforcing quota ceiling and protected-zone exclusion invariants.
   */
  export interface Params {
    readonly catchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly catchWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBycatch?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a catch event against a vessel, enforcing quota ceiling and protected-zone exclusion invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logCatchRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logCatchRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a catch event against a vessel, enforcing quota ceiling and protected-zone exclusion invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [catchTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} catchWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBycatch]
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneCode
 */
export interface logCatchRecord extends ActionDefinition<logCatchRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logCatchRecord';
    description: 'Record a catch event against a vessel, enforcing quota ceiling and protected-zone exclusion invariants.';
    displayName: 'Log Catch Record';
    modifiedEntities: {
      CatchRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logCatchRecord.ParamsDefinition;
    rid: 'ri.action.log-catch-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-catch-record';

    signatures: logCatchRecord.Signatures;
  };
  apiName: 'logCatchRecord';
  type: 'action';
  unsanitizedApiName: 'log-catch-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logCatchRecord: logCatchRecord = {
  apiName: 'logCatchRecord',
  type: 'action',
  unsanitizedApiName: 'log-catch-record',
  osdkMetadata: $osdkMetadata,
};
