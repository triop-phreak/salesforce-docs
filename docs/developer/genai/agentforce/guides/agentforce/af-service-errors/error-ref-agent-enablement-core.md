---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 053d9846d6638997fac79eb5a28b3ab3a1e202b2c35852e3eb3ac294ab15430b
title: Agent Management Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/af-service-errors/error-ref-agent-enablement-core.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-agent-enablement-core.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcd992ee8d77fdc06641b1a610e3601a457652213101de37e0d8be52f10614ae
products:
  - Agentforce
---
# Agent Management Errors

Agent Management covers the services that create, configure, publish, and run agents. It handles an agent's definition, versions, subagents, actions, connections, voice configuration, and templates, and it migrates agents from the legacy builder to Agent Script. Errors typically indicate that a request is missing required information or contains an invalid value. They can also mean that something couldn't be found, that a required license or permission is missing, that an action returned an error, or that Agentforce hit an unexpected failure.

## AGENTS_CACHE_READ_WRITE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENTS_CACHE_READ_WRITE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENTS_ROUTING_FALLBACK_404

We couldn't find a valid agent for this request. The request can't continue until it points to an existing agent.

This error occurs when:

- The identifier in the request doesn't match any existing agent.
- The agent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENTS_ROUTING_FALLBACK_404`
- The identifier from the request and the org it was sent to.

## AGENT_API_AUTH_ORG_OR_USER_ACCESS_DENIED

The user, agent, or process doesn't have permission to access the agent API. Until access is granted, it can't view or change the agent API.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_API_AUTH_ORG_OR_USER_ACCESS_DENIED`

## AGENT_API_V1_CLIENT_CALLOUT_FAILURE

A service that the agent API depends on didn't respond in time. Try again in a few minutes.

This error occurs when:

- A service that the agent API depends on didn't respond in time.
- The service is under heavy load.
- A temporary network issue delayed the response.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, and then try again.
2. If the request includes a lot of data, split it into smaller requests.
3. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_API_V1_CLIENT_CALLOUT_FAILURE`

## AGENT_API_V1_CLIENT_ORG_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access the agent API. Until access is granted, it can't view or change the agent API.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_API_V1_CLIENT_ORG_PERMISSION_DENIED`

## AGENT_API_V1_JSON_DESERIALIZATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_API_V1_JSON_DESERIALIZATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_DSL_CONFIG_RESOURCE_PLANNER_NOT_FOUND

We couldn't find a valid agent for this request. The request can't continue until it points to an existing agent.

This error occurs when:

- The identifier in the request doesn't match any existing agent.
- The agent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_CONFIG_RESOURCE_PLANNER_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## AGENT_DSL_CONFIG_RESOURCE_RETRIEVAL_UNKNOWN_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_CONFIG_RESOURCE_RETRIEVAL_UNKNOWN_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_DSL_CONFIG_RESOURCE_VERSION_ID_REQUIRED

The request is missing a required version ID. Add the version ID, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_CONFIG_RESOURCE_VERSION_ID_REQUIRED`

## AGENT_DSL_FEATURE_UNRECOGNIZED_LOGICAL_RESOURCE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_FEATURE_UNRECOGNIZED_LOGICAL_RESOURCE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_DSL_PUBLISH_RESOURCE_AGENTDSL_FIELD_REQUIRED

A required field is missing from the agent definition in the publish request. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_PUBLISH_RESOURCE_AGENTDSL_FIELD_REQUIRED`

## AGENT_DSL_PUBLISH_RESOURCE_INVALID_PARAMETER_TYPE

The agent definition includes a parameter with a type that isn't valid. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_PUBLISH_RESOURCE_INVALID_PARAMETER_TYPE`

## AGENT_DSL_PUBLISH_RESOURCE_PUBLISH_UNKNOWN_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_PUBLISH_RESOURCE_PUBLISH_UNKNOWN_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_DSL_PUBLISH_RESOURCE_UPSTREAM_REPORTED_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_DSL_PUBLISH_RESOURCE_UPSTREAM_REPORTED_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_GRAPHS_COLLECTION_LISTING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_GRAPHS_COLLECTION_LISTING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_GRAPH_REPOSITORY_CRUD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_GRAPH_REPOSITORY_CRUD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_GRAPH_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_GRAPH_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_INSTRUMENTATION_UNHANDLED_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_INSTRUMENTATION_UNHANDLED_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_JSON_PARSE_FAILURE

We couldn't read the agent definition. Correct the agent definition, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_JSON_PARSE_FAILURE`

## AGENT_JSON_RECORD_NOT_FOUND

We couldn't find a valid agent for this request. The request can't continue until it points to an existing agent.

This error occurs when:

- The identifier in the request doesn't match any existing agent.
- The agent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_JSON_RECORD_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## AGENT_JSON_SAVE_VALIDATION_FAILED

We couldn't save the agent definition because it didn't pass validation. Correct the agent definition, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_JSON_SAVE_VALIDATION_FAILED`

## AGENT_JSON_VALIDATION_SCHEMA_INCOMPLETE

The agent definition includes data that isn't valid. Correct the agent definition, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_JSON_VALIDATION_SCHEMA_INCOMPLETE`

## AGENT_MISSING_PATH_SEGMENT

A required value is missing from the request URL. Add the missing value, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_MISSING_PATH_SEGMENT`

## AGENT_PREVIEW_INFO_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_PREVIEW_INFO_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_PUBLISH_BOT_ID_MISSING

The request to publish an agent is missing the agent ID. Add the agent ID, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_PUBLISH_BOT_ID_MISSING`

## AGENT_PUBLISH_FUNCTIONALITY_NOT_ENABLED

The user doesn't have permission to commit and activate (publish) this agent. Grant the required permissions, and then try again.

This error occurs when:

- The user doesn't have the required permission, permission set, or profile access to publish agents.
- Access is restricted to a role or sharing rule that the user doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user has the required permissions, permission sets, or profile access to publish agents.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_PUBLISH_FUNCTIONALITY_NOT_ENABLED`

## AGENT_RUNTIME_DEFAULT_AGENT_USER_NOT_FOUND

We couldn't find the default agent user for this agent. The agent can't run until it has a default agent user.

This error occurs when:

- The agent doesn't have a default agent user that we can find.

### How to Troubleshoot

To resolve this error:

1. Check that the agent has a default agent user.
2. If it doesn't, assign one, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_RUNTIME_DEFAULT_AGENT_USER_NOT_FOUND`

## AGENT_RUNTIME_MISSING_BOT_VERSION

The request is missing the agent version. Add the agent version, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_RUNTIME_MISSING_BOT_VERSION`

## AGENT_RUNTIME_MISSING_USER_ID_HEADER

The request is missing the user ID. Add the user ID, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_RUNTIME_MISSING_USER_ID_HEADER`

## AGENT_RUNTIME_REQUIRED_INPUT_FIELD_MISSING

A required input field is missing from the request to the agent. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_RUNTIME_REQUIRED_INPUT_FIELD_MISSING`

## AGENT_RUNTIME_RUNNING_USER_INACTIVE_OR_NOT_FOUND

The agent's running user is inactive or can't be found. The agent can't run until it has an active running user.

This error occurs when:

- The running user is inactive.
- The running user doesn't exist.

### How to Troubleshoot

To resolve this error:

1. Check that the running user exists and is active.
2. If it doesn't, assign an active running user, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_RUNTIME_RUNNING_USER_INACTIVE_OR_NOT_FOUND`

## AGENT_SESSION_INFO_ACTION_NOT_FOUND_IN_PLANNER_INFO

We couldn't find the agent action in the planner information for this agent session. The session can't continue until the agent action (`GenAiFunction`) is part of the generative AI planner (`GenAiPlanner` or `GenAiPlannerBundle`).

This error occurs when:

- The agent action was removed from the generative AI planner after the session started.
- The session refers to an agent action that doesn't belong to this agent.

### How to Troubleshoot

To resolve this error:

1. Check that the agent action exists in the agent's generative AI planner.
2. If the agent action was removed, add it back or start a new session.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_SESSION_INFO_ACTION_NOT_FOUND_IN_PLANNER_INFO`

## AGENT_SESSION_INFO_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_SESSION_INFO_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_USER_CONTEXT_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_USER_CONTEXT_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_ASSET_CREATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_ASSET_CREATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_DATA_ACCESS_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_DATA_ACCESS_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_GENERIC_MIGRATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_GENERIC_MIGRATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_VALIDATION_FAILURE

The request for this agent version includes a value that isn't valid. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AGENT_VERSION_AND_MIGRATION_LIFECYCLE_MANAGER_VALIDATION_FAILURE`

## AI_AGENT_DELETE_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_DELETE_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_AGENT_DUPLICATE

An agent with this name or other matching details already exists. Change the name or other details, and then try again.

This error occurs when:

- An agent with the same name or another overlapping field already exists.

### How to Troubleshoot

To resolve this error:

1. Change the name or other overlapping details so that they're unique.
2. Or use the existing agent instead.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_DUPLICATE`

## AI_AGENT_EVENT_PUBLISH_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_EVENT_PUBLISH_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_AGENT_FIELD_REQUIRED

A required field is missing from the request for this agent. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_FIELD_REQUIRED`

## AI_AGENT_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this agent. Until access is granted, it can't view or change this agent.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_PERMISSION_DENIED`

## AI_AGENT_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_AGENT_UPSERT_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_AGENT_UPSERT_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_NEXT_GEN_AUTHORING_AGENT_TEMPLATE_NGA_TEMPLATE_SERVICE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_NEXT_GEN_AUTHORING_AGENT_TEMPLATE_NGA_TEMPLATE_SERVICE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_PLANNER_VOICE_DEF_DB_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_PLANNER_VOICE_DEF_DB_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_PLANNER_VOICE_DEF_DELETE_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_PLANNER_VOICE_DEF_DELETE_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_PLANNER_VOICE_DEF_GENERIC_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_PLANNER_VOICE_DEF_GENERIC_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_PLANNER_VOICE_DEF_MISSING_PARAMS

A required field is missing from the voice configuration request. Add the missing field to the request for the agent's voice configuration (`AiPlannerVoiceDef`), and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_PLANNER_VOICE_DEF_MISSING_PARAMS`

## AI_PLANNER_VOICE_DEF_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this voice configuration. Until access is granted, it can't view or change this voice configuration (`AiPlannerVoiceDef`).

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_PLANNER_VOICE_DEF_PERMISSION_DENIED`

## AI_RELATED_AGENT_DUPLICATE

A connected subagent with these details already exists. Change the details, and then try again.

This error occurs when:

- A connected subagent with the same details already exists.

### How to Troubleshoot

To resolve this error:

1. Check the existing connected subagents for a match.
2. Change the details, or use the existing connected subagent instead.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_RELATED_AGENT_DUPLICATE`

## AI_RELATED_AGENT_FIELD_REQUIRED

A required field is missing from the request for this connected subagent. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_RELATED_AGENT_FIELD_REQUIRED`

## AI_RELATED_AGENT_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this connected subagent. Until access is granted, it can't view or change this connected subagent.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_RELATED_AGENT_PERMISSION_DENIED`

## AI_RELATED_AGENT_REMOVE_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_RELATED_AGENT_REMOVE_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_RELATED_AGENT_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_RELATED_AGENT_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## AI_SURFACE_SERVICE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AI_SURFACE_SERVICE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## ATTACHMENTS_ROUTING_FAILURE

We couldn't find the attached file for this request. The request can't continue until it points to an existing attached file.

This error occurs when:

- The identifier in the request doesn't match any existing attached file.
- The attached file was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the attached file.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing attached file.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ATTACHMENTS_ROUTING_FAILURE`
- The identifier from the request and the org it was sent to.

## AUTH_PROVIDER_UDD_FACADE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `AUTH_PROVIDER_UDD_FACADE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## BASE_AGENT_RUNTIME_ACTION_ACCESS_DENIED

The user, agent, or process doesn't have permission to access this agent action. Until access is granted, it can't view or change this agent action.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_ACTION_ACCESS_DENIED`

## BASE_AGENT_RUNTIME_DATA_CLOUD_DETAILS_NOT_FOUND

The running user doesn't have access to Data 360 for this agent. Until access is granted, the agent can't use Data 360 details.

This error occurs when:

- The running user, which is the end user or the agent user, doesn't have a Data 360 license and permission set license (PSL).
- The running user is missing a Data 360 permission set or permission.

### How to Troubleshoot

To resolve this error:

1. Check that the running user has the access that Data 360 requires.
2. If you can, grant the required access, and then try again.
3. If you can't, ask your Salesforce admin to grant it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_DATA_CLOUD_DETAILS_NOT_FOUND`

## BASE_AGENT_RUNTIME_INFO_REST_BAD_REQUEST

The request for this agent includes a value that isn't valid. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_INFO_REST_BAD_REQUEST`

## BASE_AGENT_RUNTIME_INFO_REST_INTERNAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_INFO_REST_INTERNAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## BASE_AGENT_RUNTIME_INFO_REST_REQUIRED_FIELD_MISSING

A required field is missing from the request for this agent. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_INFO_REST_REQUIRED_FIELD_MISSING`

## BASE_AGENT_RUNTIME_INFO_SERVICE_UNAVAILABLE_NO_ACCESS

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_INFO_SERVICE_UNAVAILABLE_NO_ACCESS`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## BASE_AGENT_RUNTIME_MCP_PRIMITIVES_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_MCP_PRIMITIVES_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## BASE_AGENT_RUNTIME_MCP_TOOL_RETRIEVAL_PARTIAL_FAILURE

We couldn't retrieve some of the MCP tools for this agent. Try again in a few minutes.

This error occurs when:

- A service that provides MCP tools returned an error.
- A service that provides MCP tools is temporarily unavailable.
- A temporary network issue interrupted the call to a service.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_MCP_TOOL_RETRIEVAL_PARTIAL_FAILURE`

## BASE_AGENT_RUNTIME_TYPE_DEFINITION_NOT_FOUND

We couldn't find a valid agent for this request. The request can't continue until it points to an existing agent.

This error occurs when:

- The identifier in the request doesn't match any existing agent.
- The agent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_AGENT_RUNTIME_TYPE_DEFINITION_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## BASE_DB_BULK_LOAD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_DB_BULK_LOAD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## BASE_DB_ENTITY_CRUD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_DB_ENTITY_CRUD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## BASE_DB_STATIC_ASSET_LOAD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `BASE_DB_STATIC_ASSET_LOAD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## CLOUD_BASED_AGENT_CLOUD_AGENT_NOT_FOUND

We couldn't find a valid agent for this request. The request can't continue until it points to an existing agent.

This error occurs when:

- The identifier in the request doesn't match any existing agent.
- The agent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CLOUD_BASED_AGENT_CLOUD_AGENT_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## CLOUD_BASED_AGENT_PARSER_STATIC_ASSET_PARSE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `CLOUD_BASED_AGENT_PARSER_STATIC_ASSET_PARSE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_ALLOWLIST_CONFIG_LOAD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_ALLOWLIST_CONFIG_LOAD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_ALLOWLIST_CONFIG_LOAD_UNKNOWN_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_ALLOWLIST_CONFIG_LOAD_UNKNOWN_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_ALLOWLIST_CONFIG_STATIC_ASSET_NOT_FOUND

We couldn't find a configuration that agent actions need. Agentforce manages this configuration, so this error isn't caused by your setup.

### How to Troubleshoot

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_ALLOWLIST_CONFIG_STATIC_ASSET_NOT_FOUND`
- The approximate time the error occurred in UTC

## COPILOT_ALLOWLIST_CONFIG_STATIC_ASSET_PARSE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_ALLOWLIST_CONFIG_STATIC_ASSET_PARSE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_EXTERNAL_SERVICE_ACTIONS_ES_DOWNSTREAM_CALL_FAILURE

One or more of your actions calls an external service that isn't responding. Try again in a few minutes.

This error occurs when:

- An external service that one of your actions calls returned an error.
- An external service is temporarily unavailable.
- A temporary network issue interrupted the call to an external service.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_EXTERNAL_SERVICE_ACTIONS_ES_DOWNSTREAM_CALL_FAILURE`
- The names of the actions that call external services, and when the error occurred.

## COPILOT_ORCHESTRATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_ORCHESTRATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_RECOMMENDED_ACTIONS_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_RECOMMENDED_ACTIONS_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_REPROVISION_REPROVISIONING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_REPROVISION_REPROVISIONING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## COPILOT_TEMPLATE_CONVERTER_UNRECOGNIZED_PARAMETER_TYPE

The agent contains a parameter type that can't be migrated to Agent Script. Change the parameter to a supported type, and then try again.

This error occurs when:

- A parameter in the agent uses a type that the Agent Script migration doesn't support.

### How to Troubleshoot

To resolve this error:

1. Find the parameter in the agent that uses an unsupported type.
2. Change the parameter to a supported type, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_TEMPLATE_CONVERTER_UNRECOGNIZED_PARAMETER_TYPE`

## COPILOT_TEMPLATE_REPOSITORY_ACCESS_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `COPILOT_TEMPLATE_REPOSITORY_ACCESS_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## EINSTEIN_AGENT_PLATFORM_MESSAGE_ORG_PERMISSION_AUTO_ENABLE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `EINSTEIN_AGENT_PLATFORM_MESSAGE_ORG_PERMISSION_AUTO_ENABLE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## FUNCTIONS_COLLECTION_LISTING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FUNCTIONS_COLLECTION_LISTING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## FUNCTION_INVOCATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FUNCTION_INVOCATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## FUNCTION_PARSING_FAILURE

We couldn't read an agent action in the request. Correct the agent action (`GenAiFunction`), and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FUNCTION_PARSING_FAILURE`

## FUNCTION_RESPONSE_MODEL_PROVIDER_OFF

The response model that this agent uses is unavailable because its model provider is turned off. Turn on the model provider, and then try again.

This error occurs when:

- The model provider for the response model that the agent uses is turned off.
- The agent uses a response model whose provider isn't enabled in this org.

### How to Troubleshoot

To resolve this error:

1. From Setup, open Einstein Setup and turn on the model provider for the response model.
2. Or select a response model whose provider is enabled.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `FUNCTION_RESPONSE_MODEL_PROVIDER_OFF`

## GENERATIVE_AI_METADATA_SETUP_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GENERATIVE_AI_METADATA_SETUP_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_ACTION_CANDIDATE_TYPES_CANDIDATE_TYPE_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ACTION_CANDIDATE_TYPES_CANDIDATE_TYPE_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_ACTION_DB_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ACTION_DB_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_ACTION_MISSING_PARAMS

A required field is missing from the request for this agent action. Add the missing field to the request for the agent action (`GenAiFunction`), and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ACTION_MISSING_PARAMS`

## GEN_AI_ACTION_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this agent action. Until access is granted, it can't view or change this agent action (`GenAiFunction`).

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ACTION_PERMISSION_DENIED`

## GEN_AI_ACTION_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ACTION_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_METADATA_API_EXCEPTION_GENERIC

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_METADATA_API_EXCEPTION_GENERIC`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_METADATA_FIELD_MAPPING_TYPE_COERCION_FAILURE

A field value in the agent's metadata couldn't be converted to the expected type. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_METADATA_FIELD_MAPPING_TYPE_COERCION_FAILURE`

## GEN_AI_AGENT_MODEL_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_MODEL_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_SECURITY_PERMISSION_CHECK_FAILURE

The user, agent, or process doesn't have permission to access this agent. Until access is granted, it can't view or change this agent.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_SECURITY_PERMISSION_CHECK_FAILURE`

## GEN_AI_AGENT_USER_PROFILE_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_USER_PROFILE_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_VALIDATION_AGENT_LEVEL_VALIDATION_FAILURE

The agent didn't pass validation. Correct the agent, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_VALIDATION_AGENT_LEVEL_VALIDATION_FAILURE`

## GEN_AI_AGENT_VARIABLE_REPOSITORY_CRUD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_VARIABLE_REPOSITORY_CRUD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_VERSION_CLONE_DELETE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_VERSION_CLONE_DELETE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_VERSION_CLONE_MIGRATE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_VERSION_CLONE_MIGRATE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_AGENT_VERSION_CLONE_NOT_FOUND

We couldn't find the agent version for this request. The request can't continue until it points to an existing agent version.

This error occurs when:

- The identifier in the request doesn't match any existing agent version.
- The agent version was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent version.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent version.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_VERSION_CLONE_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_AGENT_VERSION_CLONE_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this agent version. Until access is granted, it can't view or change this agent version.

This error occurs when:

- The user, agent, or process doesn't have the license and permission set license (PSL) that this agent version requires.
- The user, agent, or process is missing a related permission.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required license, permission set license, and related permissions.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_AGENT_VERSION_CLONE_PERMISSION_DENIED`

## GEN_AI_ASSETS_REPOSITORY_GENERIC_ASSET_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ASSETS_REPOSITORY_GENERIC_ASSET_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_ATTACHMENT_DOWNLOAD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ATTACHMENT_DOWNLOAD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_ATTACHMENT_PRESIGNED_URL_GENERATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ATTACHMENT_PRESIGNED_URL_GENERATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_ATTACHMENT_UPLOAD_PARSING_IO_FAILURE

We couldn't read the file that you uploaded. Check the file, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_ATTACHMENT_UPLOAD_PARSING_IO_FAILURE`

## GEN_AI_BOT_NOT_FOUND

We couldn't find a valid agent for this request. The request can't continue until it points to an existing agent.

This error occurs when:

- The identifier in the request doesn't match any existing agent.
- The agent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_BOT_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_BOT_UNKNOWN_EXCEPTION

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_BOT_UNKNOWN_EXCEPTION`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_CANDIDATE_TYPES_GENERIC

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_CANDIDATE_TYPES_GENERIC`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_CANDIDATE_TYPES_NOT_FOUND

We couldn't find the agent types for this request. The request can't continue until it points to an existing agent types.

This error occurs when:

- The identifier in the request doesn't match any existing agent types.
- The agent types was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent types.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent types.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_CANDIDATE_TYPES_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_CANDIDATE_TYPES_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access these agent types. Until access is granted, it can't view or change these agent types.

This error occurs when:

- The user, agent, or process doesn't have the license and permission set license (PSL) that these agent types requires.
- The user, agent, or process is missing a related permission.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required license, permission set license, and related permissions.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_CANDIDATE_TYPES_PERMISSION_DENIED`

## GEN_AI_COPILOT_PERMISSION_DENIED

The user creating an agent doesn't have permission to use this agent template. Grant the required permissions, and then try again.

This error occurs when:

- The user doesn't have the required permission, permission set, or profile access for this agent template.
- Access is restricted to a role or sharing rule that the user doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_COPILOT_PERMISSION_DENIED`

## GEN_AI_COPILOT_TEMPLATES_PERMISSION_DENIED

The user creating an agent doesn't have permission to use this agent template. Grant the required permissions, and then try again.

This error occurs when:

- The user doesn't have the required permission, permission set, or profile access for this agent template.
- Access is restricted to a role or sharing rule that the user doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_COPILOT_TEMPLATES_PERMISSION_DENIED`

## GEN_AI_COPILOT_TEMPLATES_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_COPILOT_TEMPLATES_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FILE_ATTACHMENT_METADATA_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FILE_ATTACHMENT_METADATA_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FUNCTION_DUPLICATE_API_NAME

Another agent action already uses this API name. Each agent action (`GenAiFunction`) needs a unique API name. Change the API name, and then try again.

This error occurs when:

- Another agent action already uses the same API name.
- The agent action was already created.

### How to Troubleshoot

To resolve this error:

1. Check the existing agent actions for the same API name.
2. Change the API name, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_DUPLICATE_API_NAME`

## GEN_AI_FUNCTION_FILE_PROCESSOR_FILE_BASED_METADATA_PROCESSING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_FILE_PROCESSOR_FILE_BASED_METADATA_PROCESSING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FUNCTION_PLANNER_NOT_FOUND

We couldn't find the generative AI planner for this agent action. The agent action (`GenAiFunction`) can't be used until its generative AI planner (`GenAiPlanner` or `GenAiPlannerBundle`) exists.

This error occurs when:

- The identifier in the request doesn't match any existing generative AI planner.
- The generative AI planner was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the generative AI planner.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing generative AI planner.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_PLANNER_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_FUNCTION_RESOURCE_NOT_AVAILABLE

We couldn't find the agent action for this request. The request can't continue until it points to an existing agent action (`GenAiFunction`).

This error occurs when:

- The identifier in the request doesn't match any existing agent action.
- The agent action was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent action.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent action.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_RESOURCE_NOT_AVAILABLE`
- The identifier from the request and the org it was sent to.

## GEN_AI_FUNCTION_SERVICE_FACADE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_SERVICE_FACADE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FUNCTION_TOPIC_NOT_FOUND

We couldn't find the subagent for this agent action. The agent action (`GenAiFunction`) can't be used until its subagent (`GenAiPlugin`) exists.

This error occurs when:

- The identifier in the request doesn't match any existing subagent.
- The subagent was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the subagent.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing subagent.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_TOPIC_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_FUNCTION_TYPE_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this agent action type. Until access is granted, it can't view or change this agent action type.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_TYPE_PERMISSION_DENIED`

## GEN_AI_FUNCTION_TYPE_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_TYPE_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FUNCTION_TYPE_UNSUPPORTED

The agent action type isn't supported. Use a supported agent action type, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_TYPE_UNSUPPORTED`

## GEN_AI_FUNCTION_UNHANDLED_RUNTIME

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_UNHANDLED_RUNTIME`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FUNCTION_UNKNOWN_EXCEPTION

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_UNKNOWN_EXCEPTION`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_FUNCTION_UPSERT_FAILED

We couldn't create or update the agent action. The request conflicts with the current state of the agent action (`GenAiFunction`). Resolve the conflict, and then try again.

This error occurs when:

- The record is in a state that conflicts with the requested operation.
- Another change to the same record happened at the same time.
- The operation was already completed once.

### How to Troubleshoot

To resolve this error:

1. Refresh the record and review its current state.
2. Resolve the conflict, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_FUNCTION_UPSERT_FAILED`

## GEN_AI_INVOCABLE_ACTION_DESCRIPTION_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_INVOCABLE_ACTION_DESCRIPTION_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_INVOCABLE_ACTION_ES_DOWNSTREAM_CALL_FAILURE

A service that an invocable action calls isn't responding. Try again in a few minutes.

This error occurs when:

- A service that the invocable action calls returned an error.
- A service that the invocable action calls is temporarily unavailable.
- A temporary network issue interrupted the call to the service.

### How to Troubleshoot

To resolve this error:

1. Wait a few minutes, and then try again.
2. If the error continues, check [trust.salesforce.com](https://trust.salesforce.com) for known incidents.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_INVOCABLE_ACTION_ES_DOWNSTREAM_CALL_FAILURE`
- The name of the invocable action, and when the error occurred.

## GEN_AI_INVOCABLE_ACTION_GENERIC

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_INVOCABLE_ACTION_GENERIC`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_INVOCABLE_ACTION_NOT_FOUND

We couldn't find the invocable action for this request. The request can't continue until it points to an existing invocable action.

This error occurs when:

- The identifier in the request doesn't match any existing invocable action.
- The invocable action was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the invocable action.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing invocable action.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_INVOCABLE_ACTION_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_INVOCABLE_ACTION_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this invocable action. Until access is granted, it can't view or change this invocable action.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_INVOCABLE_ACTION_PERMISSION_DENIED`

## GEN_AI_LOCAL_ASSETS_REPOSITORY_LOCAL_ASSET_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_LOCAL_ASSETS_REPOSITORY_LOCAL_ASSET_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_LOCAL_ASSET_HELPER_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_LOCAL_ASSET_HELPER_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_MCP_INTEGRATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_MCP_INTEGRATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_MINT_ORG_JWT_MINTING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_MINT_ORG_JWT_MINTING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_MODALITY_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_MODALITY_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLANNER_ACCESS_DENIED

The user, agent, or process doesn't have permission to access this generative AI planner. Until access is granted, it can't view or change the planner (`GenAiPlanner` or `GenAiPlannerBundle`).

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_ACCESS_DENIED`

## GEN_AI_PLANNER_ATTRIBUTE_MAPPING_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_ATTRIBUTE_MAPPING_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLANNER_DB_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_DB_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLANNER_FILE_PROCESSOR_FILE_BASED_METADATA_PROCESSING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_FILE_PROCESSOR_FILE_BASED_METADATA_PROCESSING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLANNER_MULTIPLE_PLANNERS_CONFLICT

The request matches more than one generative AI planner. The request can't continue until it matches a single planner (`GenAiPlanner` or `GenAiPlannerBundle`). Resolve the conflict, and then try again.

This error occurs when:

- More than one generative AI planner matches the request.
- Another change to the planners happened at the same time.

### How to Troubleshoot

To resolve this error:

1. Review the generative AI planners for the agent and find the ones that overlap.
2. Remove or change the extra planners, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_MULTIPLE_PLANNERS_CONFLICT`

## GEN_AI_PLANNER_NOT_FOUND

We couldn't find the generative AI planner for this request. The request can't continue until it points to an existing planner (`GenAiPlanner` or `GenAiPlannerBundle`).

This error occurs when:

- The identifier in the request doesn't match any existing generative AI planner.
- The generative AI planner was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the generative AI planner.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing generative AI planner.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_NOT_FOUND`
- The planner identifier from the request and the org it was sent to.

## GEN_AI_PLANNER_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this generative AI planner. Until access is granted, it can't view or change the planner (`GenAiPlanner` or `GenAiPlannerBundle`).

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_PERMISSION_DENIED`

## GEN_AI_PLANNER_REPOSITORY_SOQL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_REPOSITORY_SOQL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLANNER_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLANNER_TYPE_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLANNER_TYPE_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_PLAN_TEMPLATE_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_PLAN_TEMPLATE_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_RESPONSE_ACTION_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_RESPONSE_ACTION_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_RULE_EXPRESSION_ASSIGNMENT_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_RULE_EXPRESSION_ASSIGNMENT_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_RULE_EXPRESSION_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_RULE_EXPRESSION_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_SURFACE_AGENT_DEFINITION_NOT_FOUND

We couldn't find the agent definition for this connection for this request. The request can't continue until it points to an existing agent definition.

This error occurs when:

- The identifier in the request doesn't match any existing agent definition.
- The agent definition was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the agent definition.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing agent definition.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_AGENT_DEFINITION_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_SURFACE_INVALID_ID_FORMAT

The ID for the connection isn't in a valid format. Correct the ID, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_INVALID_ID_FORMAT`

## GEN_AI_SURFACE_NOT_FOUND

We couldn't find the connection for this request. The request can't continue until it points to an existing connection.

This error occurs when:

- The identifier in the request doesn't match any existing connection.
- The connection was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the connection.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing connection.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## GEN_AI_SURFACE_NO_ACTIVE_AGENT_VERSION

The connection can't be set up or used because it doesn't have an active agent version assigned to it. Make sure a version of your agent is active and associated with a connection, and then try again.

This error occurs when:

- No version of your agent is active.
- The active version isn't associated with the connection.

### How to Troubleshoot

To resolve this error:

1. Check that a version of your agent is active.
2. Associate the active version with the connection, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_NO_ACTIVE_AGENT_VERSION`

## GEN_AI_SURFACE_NO_MATCHING_SURFACE

We couldn't find the connection for this request. The request can't continue until it points to an existing connection.

This error occurs when:

- The identifier in the request doesn't match any existing connection.
- The connection was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the connection.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing connection.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_NO_MATCHING_SURFACE`
- The identifier from the request and the org it was sent to.

## GEN_AI_SURFACE_ORG_NO_ACCESS

This org doesn't have access to this connection. Until the org has access, the agent can't use the connection.

This error occurs when:

- The org doesn't have access to this connection.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the org has access to this connection.
2. Grant the org access to the connection, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_ORG_NO_ACCESS`

## GEN_AI_SURFACE_PERMISSION_ORG_CHECK

This org doesn't have access to this connection. Until the org has access, the agent can't use the connection.

This error occurs when:

- The org doesn't have access to this connection.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the org has access to this connection.
2. Grant the org access to the connection, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_PERMISSION_ORG_CHECK`

## GEN_AI_SURFACE_PERMISSION_USER_CHECK

The user, agent, or process doesn't have permission to access this connection. Until access is granted, it can't view or change this connection.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_PERMISSION_USER_CHECK`

## GEN_AI_SURFACE_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_SURFACE_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_SURFACE_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_TOPIC_DB_API_GENERIC_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_TOPIC_DB_API_GENERIC_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_TOPIC_PERMISSION_DENIED

The user, agent, or process doesn't have permission to access this subagent. Until access is granted, it can't view or change this subagent (`GenAiPlugin`).

This error occurs when:

- The user, agent, or process doesn't have the license and permission set license (PSL) that this subagent requires.
- The user, agent, or process is missing a related permission.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required license, permission set license, and related permissions.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_TOPIC_PERMISSION_DENIED`

## GEN_AI_TOPIC_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_TOPIC_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_TOPIC_RETRIEVAL_ERROR

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_TOPIC_RETRIEVAL_ERROR`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GEN_AI_VALIDATION_GENERIC_VALIDATION_FAILURE

The request includes a value that isn't valid. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_VALIDATION_GENERIC_VALIDATION_FAILURE`

## GEN_AI_VOICE_PLANNER_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GEN_AI_VOICE_PLANNER_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## GOOGLE_WORKSPACE_AUTH_PROVIDER_UTIL_OAUTH_PROVIDER_INTEGRATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `GOOGLE_WORKSPACE_AUTH_PROVIDER_UTIL_OAUTH_PROVIDER_INTEGRATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## INVOCABLE_ACTION_RESULT_APEX_FAILED

The Apex code behind the action threw an exception. The action's error message names the exception.

This error occurs when:

- The Apex class behind the action threw an unhandled exception.
- The Apex code hit a governor limit or a data condition that it doesn't handle.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the exception.
2. Ask the owner of the Apex class to fix the code.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_APEX_FAILED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_ERROR

The action failed without a more specific error. The action's error message identifies the action.

This error occurs when:

- The action returned an error that doesn't match a more specific code.
- Custom Apex or Flow logic behind the action failed.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to identify the action.
2. If the action is custom Apex or Flow, ask its owner to investigate.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_ERROR`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_EXTERNAL_AUTH_FAILED

An external system that the action connects to rejected the stored credentials. Check the connection setup, such as the Named Credential, and then try again.

This error occurs when:

- The credentials in a Named Credential or External Credential are wrong or expired.
- The external system revoked access for the configured account.

### How to Troubleshoot

To resolve this error:

1. Check the Named Credential or External Credential that the action uses.
2. Update the stored credentials or reauthorize the connection, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_EXTERNAL_AUTH_FAILED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_EXTERNAL_SERVICE_FAILED

An external system that the action calls failed or returned an error. It might have completed part of the work.

This error occurs when:

- The external system returned an error response.
- The call to the external system timed out, or the connection failed.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message for the external system's response.
2. Check whether the external system completed any of the work before you run the action again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_EXTERNAL_SERVICE_FAILED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_FUNCTIONALITY_NOT_ENABLED

The action needs a feature that isn't enabled in this org. Turn on the feature, and then try again.

This error occurs when:

- The feature or setting that the action depends on is turned off in the org.
- The org's edition doesn't include the feature.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the feature.
2. Ask your Salesforce admin to turn on the feature in Setup.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_FUNCTIONALITY_NOT_ENABLED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_INVALID_DATE_FORMAT

A date passed to the action isn't in a valid format. Provide the date in the format that the action expects, and then try again.

This error occurs when:

- A date input uses a format that the action doesn't accept.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the date input.
2. Provide the date in the format that the action expects.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_INVALID_DATE_FORMAT`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_INVALID_EMAIL_ADDRESS

An email address passed to the action isn't valid. Provide a valid email address, and then try again.

This error occurs when:

- An email address input is malformed or empty.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the email input.
2. Provide a valid email address.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_INVALID_EMAIL_ADDRESS`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_INVALID_INPUT

The action rejected an input value as not valid. The action's error message names the input.

This error occurs when:

- A record ID passed to the action isn't valid.
- An input value is outside the allowed values or conflicts with another input.
- A record passed to the action isn't related to the other inputs the way the action requires.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the input that the action rejected.
2. Correct the input value, and then run the action again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_INVALID_INPUT`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_INVALID_RECORD_STATE

A record that the action works on is in a state that doesn't allow the operation, such as the wrong status. Update the record, and then run the action again.

This error occurs when:

- The record has a status that doesn't allow the operation.
- The record is missing a field value that the action requires.
- A field on the record has a value that isn't valid for the action.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the record and field.
2. Update the record so that it meets the action's requirements, and then run the action again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_INVALID_RECORD_STATE`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_INVALID_TYPE

An ID passed to the action belongs to the wrong type of record for that input. Pass an ID or value of the type that the input expects.

This error occurs when:

- A record ID for one object was passed to an input that expects a different object.
- An input value has the wrong data type.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the input.
2. Pass an ID or value of the type that the input expects.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_INVALID_TYPE`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_LICENSE_REQUIRED

The action needs a license that this org doesn't have. Contact your Salesforce account executive to get the license.

This error occurs when:

- The org doesn't have the license or package license that the action requires.
- The license has expired.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the license.
2. Contact your Salesforce account executive to get the license.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_LICENSE_REQUIRED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_LIMIT_EXCEEDED

The action exceeded a limit on request size or request frequency. The action's error message says which limit.

This error occurs when:

- The request included more records or items than the action allows.
- The action accepts only one record per request and received more.
- Too many requests were sent to the action, or to a service that it uses, in a short period.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to see which limit the request exceeded.
2. For a size limit, reduce the number of records or items in the request.
3. For a frequency limit, reduce how often the action is called.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_LIMIT_EXCEEDED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_RECORD_NOT_FOUND

A record that the action needs doesn't exist or was deleted. Confirm that the record exists, and then run the action again.

This error occurs when:

- The record was deleted after the action started.
- A related record that the action requires doesn't exist.
- A Salesforce record isn't mapped to the external record that the action needs.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the missing record.
2. Confirm that the record exists and that the running user can see it, or create the missing related record.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_RECORD_NOT_FOUND`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_REQUEST_REJECTED

The action refused the request. The action's error message says why.

This error occurs when:

- The action doesn't support the combination of inputs.
- The operation isn't allowed in the current context.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to see why the action refused the request.
2. Change the request as the message describes.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_REQUEST_REJECTED`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_REQUIRED_FIELD_MISSING

The action couldn't run because a required input is missing. The action's error message names the input.

This error occurs when:

- A required input parameter of the action wasn't provided.
- An input that's required only in combination with another input wasn't provided.
- The agent called the action without any input values.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the missing input.
2. Make sure that the agent or caller provides a value for that input.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_REQUIRED_FIELD_MISSING`
- The action's error message, and when the error occurred.

## INVOCABLE_ACTION_RESULT_SERVICE_UNAVAILABLE

A service that the action depends on is unavailable. Try again in a few minutes.

This error occurs when:

- A Salesforce or external service that the action calls is down or under maintenance.

### How to Troubleshoot

To resolve this error:

1. Read the action's error message to find the service.
2. Check [trust.salesforce.com](https://trust.salesforce.com) for known incidents, and then run the action again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `INVOCABLE_ACTION_RESULT_SERVICE_UNAVAILABLE`
- The action's error message, and when the error occurred.

## LINKED_ENTITY_INVALID_REQUEST

A required field is missing from the request for a linked context variable. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `LINKED_ENTITY_INVALID_REQUEST`

## LINKED_ENTITY_VOICE_CALL_PERMISSION_REQUIRED

The user, agent, or process doesn't have permission to access the voice call that provides this agent's linked context variables. Until access is granted, the agent can't use the linked context variables from that voice call.

This error occurs when:

- The user, agent, or process doesn't have the required permission, permission set, or profile access.
- Access is restricted to a role or sharing rule that the user, agent, or process doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user, agent, or process has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `LINKED_ENTITY_VOICE_CALL_PERMISSION_REQUIRED`

## MULTI_AGENT_REPOSITORY_FIELD_REQUIRED

A required field is missing from the request for multi-agent orchestration. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MULTI_AGENT_REPOSITORY_FIELD_REQUIRED`

## MULTI_AGENT_REPOSITORY_ORG_ACCESS_ERROR

This org doesn't have access to multi-agent orchestration. Until the org has access, agents can't connect to other agents.

This error occurs when:

- The org doesn't have access to multi-agent orchestration.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the org has access to multi-agent orchestration.
2. Grant the org access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MULTI_AGENT_REPOSITORY_ORG_ACCESS_ERROR`

## MULTI_AGENT_REPOSITORY_RELATED_AGENT_NOT_FOUND

The connected subagent in the request doesn't exist. Use a connected subagent that exists, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MULTI_AGENT_REPOSITORY_RELATED_AGENT_NOT_FOUND`

## MULTI_AGENT_REPOSITORY_SELF_RELATION_NOT_ALLOWED

An agent can't be connected to itself. Choose a different agent for the connection, and then try again.

This error occurs when:

- The request tries to connect an agent as its own subagent.

### How to Troubleshoot

To resolve this error:

1. Review the request and find the agent that's connected to itself.
2. Choose a different agent for the connection, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MULTI_AGENT_REPOSITORY_SELF_RELATION_NOT_ALLOWED`

## MULTI_AGENT_REPOSITORY_VALIDATION_GENERIC

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `MULTI_AGENT_REPOSITORY_VALIDATION_GENERIC`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## NEXT_GEN_AUTHORING_MIGRATION_ACCESS_DISABLED

The user migrating an agent doesn't have the required permissions. Grant the required permissions, and then try again.

This error occurs when:

- The user doesn't have the required permission, permission set, or profile access for the Agent Script migration.
- Access is restricted to a role or sharing rule that the user doesn't meet.
- Access changed recently, and the change hasn't taken effect yet.

### How to Troubleshoot

To resolve this error:

1. Check that the user has the required permissions, permission sets, or profile access.
2. Grant the required access, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NEXT_GEN_AUTHORING_MIGRATION_ACCESS_DISABLED`

## NEXT_GEN_AUTHORING_MIGRATION_BAD_REQUEST

The Agent Script migration request contains data that Salesforce doesn't support. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NEXT_GEN_AUTHORING_MIGRATION_BAD_REQUEST`

## NEXT_GEN_AUTHORING_MIGRATION_MISSING_ARG

A required field is missing from the Agent Script migration request. Add the missing field, and then try again.

This error occurs when:

- A required field is blank in the request.
- The tool or integration that sent the request didn't include a value that the operation requires.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing required field.
2. Add a value for the field, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NEXT_GEN_AUTHORING_MIGRATION_MISSING_ARG`

## NEXT_GEN_AUTHORING_MIGRATION_PROCESSING_HALTED

The Agent Script migration request contains data that Salesforce doesn't support. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NEXT_GEN_AUTHORING_MIGRATION_PROCESSING_HALTED`

## NGA_AGENT_TEMPLATE_REPOSITORY_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `NGA_AGENT_TEMPLATE_REPOSITORY_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## PLANNERS_METHOD_NOT_ALLOWED_ROUTING

The request uses a method that this endpoint doesn't support. Use a supported request method, and then try again.

This error occurs when:

- The request used a method, such as `PUT` or `DELETE`, that the endpoint doesn't support.
- The request is going to an outdated or incorrect endpoint.
- An integration was built for an older version where this endpoint accepted a different method.

### How to Troubleshoot

To resolve this error:

1. Check the API reference for the methods that this endpoint supports.
2. Update the request to use a supported method.
3. If the endpoint seems wrong, confirm that you're calling the intended endpoint.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLANNERS_METHOD_NOT_ALLOWED_ROUTING`

## PLANNER_CONFIG_RETRIEVAL_UNPROCESSABLE

We couldn't process the configuration for the generative AI planner. The request can't continue until every resource that the planner (`GenAiPlanner` or `GenAiPlannerBundle`) references exists and is set up correctly.

This error occurs when:

- The planner references an agent action, subagent, or grounding source that is missing, deleted, or set up incorrectly.
- The planner configuration is inconsistent, so we couldn't assemble it.
- A resource that the planner depends on returned data in an unexpected format.

### How to Troubleshoot

To resolve this error:

1. Review the planner and confirm that every resource it references exists and is set up correctly.
2. Confirm that the request targets the correct org or environment.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLANNER_CONFIG_RETRIEVAL_UNPROCESSABLE`

## PLANNER_ENTITY_MISSING_REQUIRED_ENTITY_DATA

The request is missing data that the generative AI planner requires. Add the missing data to the planner (`GenAiPlanner` or `GenAiPlannerBundle`), and then try again.

This error occurs when:

- The request doesn't include data that the generative AI planner requires.
- A required value is blank or in the wrong format.

### How to Troubleshoot

To resolve this error:

1. Review the request to find the missing planner data.
2. Add the missing data, and then try again.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLANNER_ENTITY_MISSING_REQUIRED_ENTITY_DATA`

## PLANNER_ENTITY_PERSISTENCE_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLANNER_ENTITY_PERSISTENCE_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## PLANNER_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLANNER_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## PLANS_COLLECTION_LISTING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLANS_COLLECTION_LISTING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## PLAN_RETRIEVAL_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `PLAN_RETRIEVAL_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## RESPONSE_FORMAT_TEMPLATE_SCHEMA_VALIDATION_FAILURE

The schema for the response format template isn't valid. Correct the schema, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `RESPONSE_FORMAT_TEMPLATE_SCHEMA_VALIDATION_FAILURE`

## ROUTING_CONFIG_RESOLUTION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `ROUTING_CONFIG_RESOLUTION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## STATIC_CLOUD_BASED_AGENT_STATIC_ASSET_LOAD_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `STATIC_CLOUD_BASED_AGENT_STATIC_ASSET_LOAD_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## STATIC_PLAN_RETRIEVAL_UNPROCESSABLE

We couldn't process the plan for this request. The request can't continue until every resource that the generative AI planner (`GenAiPlanner` or `GenAiPlannerBundle`) references exists and is set up correctly.

This error occurs when:

- The plan references an agent action, subagent, or grounding source that is missing, deleted, or set up incorrectly.
- The plan is inconsistent, so we couldn't assemble it.
- A resource that the plan depends on returned data in an unexpected format.

### How to Troubleshoot

To resolve this error:

1. Review the request and confirm that every resource that the plan references exists and is set up correctly.
2. Confirm that the request targets the correct org or environment.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `STATIC_PLAN_RETRIEVAL_UNPROCESSABLE`

## SURFACE_AGENT_SCRIPT_FORMATTER_AGENTSCRIPT_FORMATTING_PARSING_FAILURE

We couldn't read the Agent Script formatting for this connection. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SURFACE_AGENT_SCRIPT_FORMATTER_AGENTSCRIPT_FORMATTING_PARSING_FAILURE`

## SURFACE_INVOCATIONS_COLLECTION_LISTING_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SURFACE_INVOCATIONS_COLLECTION_LISTING_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## SURFACE_INVOCATION_BUFFERED_BODY_PARSE_FAILURE

We couldn't read the body of the request to this connection. Correct the value, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SURFACE_INVOCATION_BUFFERED_BODY_PARSE_FAILURE`

## SURFACE_INVOCATION_FAILURE

This error code indicates an unexpected system error and not an issue with your configuration. If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `SURFACE_INVOCATION_FAILURE`
- Any context that might help with the investigation, such as when the error occurred, what you or your end user were doing at the time, and whether you're able to reproduce it

## UDD_ENUM_UNKNOWN_ENUM_CODE

The request includes a value that isn't valid for an agent field. Use one of the values that the field allows, and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `UDD_ENUM_UNKNOWN_ENUM_CODE`

## VOICE_ENTITY_VOICE_NOT_FOUND

We couldn't find the voice configuration for this request. The request can't continue until it points to an existing voice configuration (`AiPlannerVoiceDef`).

This error occurs when:

- The identifier in the request doesn't match any existing voice configuration.
- The voice configuration was deleted or renamed after the identifier was captured.
- The request targets a different org or environment than the one that contains the voice configuration.

### How to Troubleshoot

To resolve this error:

1. Check that the identifier in the request matches an existing voice configuration.
2. Confirm that the request targets the org or environment that contains it.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `VOICE_ENTITY_VOICE_NOT_FOUND`
- The identifier from the request and the org it was sent to.

## VOICE_ENTITY_VOICE_VALIDATION_FAILURE

The voice configuration in the request isn't valid. Correct the agent's voice configuration (`AiPlannerVoiceDef`), and then try again.

This error occurs when:

- A value in the request is outside the accepted format or range.
- A value in the request has the wrong data type or encoding.
- The request uses field definitions from an older version.

### How to Troubleshoot

To resolve this error:

1. Review the request, and correct any value that isn't valid or supported.
2. Confirm that each value uses the expected format and type.

If the issue persists, contact Salesforce Customer Support with the following information.

- The trace ID from the error response (`instance` field, format `urn:trace:...`)
- The error code: `VOICE_ENTITY_VOICE_VALIDATION_FAILURE`
