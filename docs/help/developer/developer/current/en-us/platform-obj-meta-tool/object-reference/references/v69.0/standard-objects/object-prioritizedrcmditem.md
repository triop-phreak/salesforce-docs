---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33afa831a210d9f813053b516787cfca3b798d8f9235e73254f42f86cb00e8ae
title: PrioritizedRcmdItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-prioritizedrcmditem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prioritizedrcmditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23307ff21392ce9f792d52c921d9b9edc245b63035e4deccf0f922f3630aa863
products:
  - Salesforce Platform
---
# PrioritizedRcmdItem

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `update()`, `upsert()`

## Fields

### PrioritizedRcmdDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PrioritizedRcmdDefinition
- **Relationship type:** relationship
- **Refers to:** PrioritizedRcmdDefinition

### PrioritizedRcmdId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** PrioritizedRcmd
- **Relationship type:** masterdetail
- **Refers to:** PrioritizedRcmd

### PrioritizedRcmdItemOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PrioritizedRcmdItemOwner
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### RelatedActionRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** RelatedActionRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### RelatedEntityName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### SourceActionRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** SourceActionRecord
- **Relationship type:** polymorphic
- **Refers to:** [AiGenActionItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aigenactionitem.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### SourceEntityName

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort

