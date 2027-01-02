---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48763e8dff8043a8a920eb211aaaf667046058011ad5515a479658f3a2727ae6
title: AiAgentToolExecutionApproval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aiagenttoolexecutionapproval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagenttoolexecutionapproval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe7c5beffa675be4d201b6ad9618bb700a60ddc27945569a55d8a73c67ffd774
products:
  - Salesforce Platform
---

# AiAgentToolExecutionApproval

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AgentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Agent
- **Relationship type:** polymorphic
- **Refers to:** [AiAgent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html), [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### ApprovableIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### ApprovableType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ContextIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### DecidedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ExpiresDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the AI Agent Tool Execution Approval.

### Reason

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ToolMetadata

- **Type:** textarea
- **Properties:** Create, Nillable, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AiAgentToolExecutionApprovalChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 68.0.

