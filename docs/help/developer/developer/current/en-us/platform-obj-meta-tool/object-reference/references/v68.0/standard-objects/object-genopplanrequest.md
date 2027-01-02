---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccb01359c6233d9e4a4ef615e9d0671de60cf1a8c2785d4f787f6c9502f1e6f3
title: GenOpPlanRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-genopplanrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-genopplanrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d952ce3fe89b765d66ade258102013f94e86ba338db125eff6199de4056be1c
products:
  - Salesforce Platform
---
# GenOpPlanRequest

Represents a request to generate a service plan.

Each request is stored as record data. We support all delete operations at the record or bulk level. For example, you can [use Bulk API 2.0 to delete multiple records in Marketing Cloud Next](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-objects-delete-bulk.html).

## Version

Introduced in API version 62.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- To access this object, you must have the Service Planner Access add-on license.

## Fields

### AgentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Agent
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### CopilotId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The ID of the Einstein Copilot associated with the plan request.

This field is a relationship field.
- **Relationship name:** Copilot
- **Relationship type:** relationship
- **Refers to:** GenAIPlannerDefinition

### CopilotName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The name of the Einstein Copilot associated with the plan request.

### ErrorCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** (Optional) The standard error code when plan generation fails.
- **Possible values:**
  - **AgentNotActive** — AgentNotActive
  - **AgentNotFound** — AgentNotFound
  - **CaseGroundingNotEnabled** — CaseGroundingNotEnabled
  - **InstructionsOrActionsNotFound** — InstructionsOrActionsNotFound
  - **InsufficientData** — InsufficientData
  - **InvalidRecordId** — InvalidRecordId
  - **NoEligibilityDefined** — NoEligibilityDefined
  - **NotEligible** — NotEligible
  - **RagConfigurationError** — RagConfigurationError
  - **StepSummaryEmpty** — StepSummaryEmpty
  - **TopicIdNotFound** — TopicIdNotFound
  - **TopicNotFound** — TopicNotFound
  - **Unknown** — Unknown

### ErrorMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The error message when plan generation fails.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0
- **Description:** The combined language and locale ISO code, which controls the language of the Generated Operation Plan Request.

### LlmModelName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The name of the large language model used for plan generation. The maximum length is 80 characters.

### LlmProviderName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The name of the LLM provider. The maximum length is 80 characters.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Required) The auto-generated name of the generated operation plan request.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** (Required) The ID of the service plan parent record.

This field is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### PromptTemplateDevName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The developer name of the prompt template used for plan generation. The maximum length is 80 characters.

### PromptTemplateVersionNo

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Optional) The version number of the prompt template.

### Reason

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** (Required) The reason why plan generation failed or returned no steps.
- **Possible values:**
  - **CannotGeneratePlan** — CannotGeneratePlan
  - **NoEligibilityConfig** — NoEligibilityConfig
  - **None** — None
  - **NoPlanGenerated** — NoPlanGenerated
  - **PlanEmptyInsufficientData** — PlanEmptyInsufficientData
  - **RagConfigurationError** — RagConfigurationError
  - **ThresholdError** — ThresholdError
  - **ThresholdNotMet** — ThresholdNotMet

### RequestSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** (Optional) The source where the plan request originated.
- **Possible values:**
  - **CASE** — CASE
  - **EINSTEIN_LEX** — EINSTEIN_LEX
  - **INCIDENT** — INCIDENT

### RequestType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** (Required) The type of service plan request.
- **Possible values:**
  - **Close** — Close
  - **Generation** — Generation
  - **Summary** — Summary

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** (Required) The status of the plan generation request.
- **Possible values:**
  - **Error** — Error
  - **Incomplete** — Incomplete
  - **InProgress** — InProgress
  - **Success** — Success

### Utterance

- **Type:** textarea
- **Properties:** Nillable
- **Description:** (Optional) The natural language input or prompt used for plan generation. The maximum length is 32,000 characters.

