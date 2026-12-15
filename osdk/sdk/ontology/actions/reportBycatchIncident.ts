import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reportBycatchIncident {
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
    incidentDescription: {
      displayName: 'IncidentDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidentTimestamp: {
      displayName: 'IncidentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportedBy: {
      displayName: 'ReportedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionStatus: {
      displayName: 'ResolutionStatus';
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
   * File a new bycatch incident report. Always escalates to human sign-off regardless of confidence.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentDescription: ActionParam.PrimitiveType<'string'>;

    readonly incidentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportedBy: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * File a new bycatch incident report. Always escalates to human sign-off regardless of confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reportBycatchIncident.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reportBycatchIncident.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * File a new bycatch incident report. Always escalates to human sign-off regardless of confidence.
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
 * @param {ActionParam.PrimitiveType<"string">} incidentDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} incidentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} reportedBy
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanApproval]
 * @param {ActionParam.PrimitiveType<"string">} [resolutionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reportBycatchIncident extends ActionDefinition<reportBycatchIncident.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reportBycatchIncident';
    description: 'File a new bycatch incident report. Always escalates to human sign-off regardless of confidence.';
    displayName: 'Report Bycatch Incident';
    modifiedEntities: {
      BycatchIncident: {
        created: true;
        modified: false;
      };
    };
    parameters: reportBycatchIncident.ParamsDefinition;
    rid: 'ri.action.report-bycatch-incident';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'report-bycatch-incident';

    signatures: reportBycatchIncident.Signatures;
  };
  apiName: 'reportBycatchIncident';
  type: 'action';
  unsanitizedApiName: 'report-bycatch-incident';
  osdkMetadata: typeof $osdkMetadata;
}

export const reportBycatchIncident: reportBycatchIncident = {
  apiName: 'reportBycatchIncident',
  type: 'action',
  unsanitizedApiName: 'report-bycatch-incident',
  osdkMetadata: $osdkMetadata,
};
