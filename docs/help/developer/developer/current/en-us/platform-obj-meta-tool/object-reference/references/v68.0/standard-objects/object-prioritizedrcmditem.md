---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2666ca75f60ee47e51bc1df812b998b5d42ca6589b869a6e03cc1cacf4ebbf85
title: PrioritizedRcmdItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-prioritizedrcmditem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prioritizedrcmditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a018621403ff126f71439e8594a72b8daf08d6e976600de8186726d3ef0b0ad2
products:
  - Salesforce Platform
---
# PrioritizedRcmdItem

Represents a prioritized action assigned to a user.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `update()`, `upsert()`

## Fields

### PrioritizedRcmdDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. The ID of the feature definition record this action item belongs to.
- **Relationship name:** PrioritizedRcmdDefinition
- **Relationship type:** relationship
- **Refers to:** PrioritizedRcmdDefinition

### PrioritizedRcmdId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the prioritized recommendation record this item belongs to.
- **Relationship name:** PrioritizedRcmd
- **Relationship type:** masterdetail
- **Refers to:** PrioritizedRcmd

### PrioritizedRcmdItemOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. The ID of the source action record.
- **Relationship name:** PrioritizedRcmdItemOwner
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### RelatedActionRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The ID of the related record to the source action record.
- **Relationship name:** RelatedActionRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### RelatedEntityName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Categorizes the type of related object associated with the prioritized recommendation item.

### SourceActionRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the source action record that originated this recommendation item. This is a polymorphic relationship field.
- **Relationship name:** SourceActionRecord
- **Relationship type:** polymorphic
- **Refers to:** [AiGenActionItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aigenactionitem.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### SourceEntityName

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. Categorizes the object type of the source record from which this recommendation item was generated.

