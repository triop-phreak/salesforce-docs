---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 984bc309a0f751642874e8485784f7484119daa2e2d3e04486a1236dd3e624fb
title: CollaborationGroupRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collaborationgrouprecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgrouprecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7244df983668087bf9ccb4be48fcd1675f57668d3eaf3ec9d19bf3fb40602fff
products:
  - Salesforce Platform
---

# CollaborationGroupRecord

Represents the records associated with Chatter groups.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CollaborationGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Chatter group.

This is a relationship field.
- **Relationship name:** CollaborationGroup
- **Relationship type:** relationship
- **Refers to:** [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html)

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Optional. The ID of the Experience Cloud site that the group belongs to. Available from API version 34.0.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### RecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the record associated with the Chatter group.

This is a polymorphic relationship field.
- **Relationship name:** Record
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), CustomEntityDataTemplate, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CollaborationGroupRecordChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

