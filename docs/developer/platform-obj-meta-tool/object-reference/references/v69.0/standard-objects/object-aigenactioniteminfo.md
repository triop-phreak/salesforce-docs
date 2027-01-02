---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bfcd4b66cb57beaa60e30892d1fd3d5dc550e785b76076ca55af4fab4ba5f05
title: AiGenActionItemInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aigenactioniteminfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aigenactioniteminfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed85eedf100af6237161fdc9fb158fb710fc9d9c6ee0c834502b1d748cebb6f8
products:
  - Salesforce Platform
---

# AiGenActionItemInfo

Represents the contextual information for AI-generated actions. It tracks the agent recommendations, their rationale, and the current action status.

## Version

Introduced in API version 67.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- Agentforce Pipeline Management must be enabled. Only the agent user can create AiGenActionItem records.

## Fields

### ActionItemOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID associated with the owner of the AI-generated action item. The owner can be an agent or human user, and can change during the review and execution process. By default, the owner is an agent or queue.

This field is a polymorphic relationship field.
- **Relationship name:** ActionItemOwner
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### AgentType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. The specific agent that suggests and processes the AI-generated action item.

### BotDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the agent definition that can execute the AI-generated action item.

This field is a relationship field.
- **Relationship name:** BotDefinition
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### BotVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the agent version that can execute the AI-generated action item.

This field is a relationship field.
- **Relationship name:** BotVersion
- **Relationship type:** relationship
- **Refers to:** [BotVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botversion.html)

### CustomAgentActionName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the custom agent action.

### ExpirationDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Required. The timestamp when the AI-generated action item expires.

### FieldName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the field to update when the AI-generated action item is a field update.

### GeneratedResponseIdRef

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of generated result in the GenAIGeneration DMO. This field can be used by human users to provide feedback on the AI-generated action item.

### OriginalValue

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The original value of the field before it's updated by the AI-generated action item.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. The record that the AI-generated action item is for.

This field is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ParentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Required. The object that the AI-generated action item is for.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. The status of the AI-generated action item.

### Subject

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. The subject line that displays to users indicating what the action item is.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. The type of AI-generated action item. For example, field update or custom agent action.

