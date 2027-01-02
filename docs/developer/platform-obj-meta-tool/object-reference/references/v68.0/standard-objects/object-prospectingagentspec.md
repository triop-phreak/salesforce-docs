---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c55628496580103cf381587a227eed85f3432fb5f7b0b3b882ab14a989b7209b
title: ProspectingAgentSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-prospectingagentspec.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec127513276c3e04aac12474f220c2de567fe627ca067ab0c64e0ed523873cf4
products:
  - Salesforce Platform
---
# ProspectingAgentSpec

Represents a Prospecting Agent specification.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### AgentDeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The developer name associated with the agent.

### BotDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field is a relationship field.
- **Relationship name:** BotDefinition
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### CurrentRunErrorCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The error code from the prospecting agent’s most recent run that wasn’t skipped. This field is null unless that run failed.
- **Possible values:**
  - **AgentConfigInvalid**
  - **AgentInactive**
  - **AgentTimeout**
  - **GeneralException**
  - **InvalidInputs**
  - **ReportSelectionInvalid**
  - **UnknownError**
  - **ZoomInfoAuthFailure**
  - **ZoomInfoLookupFailed**
  - **ZoomInfoQuotaExhausted**
  - **ZoomInfoRateLimited**

### CurrentRunStartDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the current run started.

### CurrentRunStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the prospecting agent’s most recent run that wasn’t skipped.
- **Possible values:**
  - **Completed**
  - **Failed**
  - **Interrupted**
  - **NotAvailable**
  - **Pending**
  - **Queued**
  - **Running**
  - **Skipped**

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on Create, Filter, Group, Sort, Update
- **Description:** This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

