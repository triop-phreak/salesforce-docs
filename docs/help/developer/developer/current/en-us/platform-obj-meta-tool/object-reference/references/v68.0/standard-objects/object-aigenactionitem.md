---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3a286d9608499fddf0df133c015c619955b5288a11a815fe7bbe3915ed7db2d
title: AiGenActionItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aigenactionitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aigenactionitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c5628aacd26c2d859699ac0db09da2373308a621fc46144f6d799c8e2df5f72
products:
  - Salesforce Platform
---
# AiGenActionItem

Represents business actions suggested by generative AI. AI-generated action items are sent to either agents for automatic execution or human users for review, depending on org preference and if there are any errors in the process.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert ( )`

## Special Access Rules
- Agentforce Pipeline Management must be enabled. Only the agent user can create AiGenActionItem records.

## Fields

### ActionItemOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The ID associated with the owner of the AI-generated action item. The owner can be an agent or human user, and can change during the review and execution process. By default, the owner is an agent or queue.

This field is a polymorphic relationship field.
- **Relationship name:** ActionItemOwner
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### ActionResult

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The result generated when the agent action is executed.

### AgentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The specific agent that processes the AI-generated action item.

### AiGenActionItemInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Required. The ID of the AI-generated action item information record associated with this action item.

This field is a relationship field.
- **Relationship name:** AiGenActionItemInfo
- **Relationship type:** relationship
- **Refers to:** [AiGenActionItemInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aigenactioniteminfo.html)

### BotDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The bot record with a template name that matches the value in the Sales Management agent template.

This field is a relationship field.
- **Relationship name:** BotDefinition
- **Relationship type:** relationship
- **Refers to:** [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html)

### BotVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The bot version from the bot record with an ID that matches the ID of the Sales Management agent bot record.

This field is a relationship field.
- **Relationship name:** BotVersion
- **Relationship type:** relationship
- **Refers to:** [BotVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botversion.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The explanation of why the action item has been suggested. The description provides additional context to guide human users and agents in their decision-making.

### ExpirationDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. The date that the action item expires and is deleted. AI-generated action items are no longer visible to users after 14 days and removed from records after 30 days.

### GeneratedResponseIdRef

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of generated result in the GenAIGeneration DMO. This field can be used by human users to provide feedback on the AI-generated action item.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Required. The ID of the record that the AI-generated action item is associated with.

This field is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The status of the AI-generated action item.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The subject line that displays to users indicating what the action item is.

### SuggestedNewValue

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 67.0
- **Description:** The new field value suggested by generative AI for the action item.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. The category that the action item falls under. This field can be used to search for specific action items, such as field updates or follow-up sales emails.

### UnmodActionItemOutput

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Required. The unmodified output for the action item produced by AI, whether from a prompt template or other generation method.

### Utterance

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 67.0
- **Description:** The user utterance or prompt that generated this action item.

