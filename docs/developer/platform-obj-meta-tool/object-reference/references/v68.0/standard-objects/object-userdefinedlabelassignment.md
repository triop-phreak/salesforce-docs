---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a9e5f70857290abc3cf2c29f66b4d7d5c3c1e1c4d082202a2d7c4f9399b97a2
title: UserDefinedLabelAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userdefinedlabelassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdefinedlabelassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f97102e6644eb8ed3dd37f5cabeadf97756a07fa2b78976da1c22467e4c7ce61
products:
  - Salesforce Platform
---
# UserDefinedLabelAssignment

Represents a relationship between a record label and the item the user assigned it to.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EntityType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Object label of the Item record derived from ItemId.

### ItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the Item record added to the UserDefinedLabel record.

This field is a polymorphic relationship field.
- **Relationship name:** Item
- **Relationship type:** polymorphic
- **Refers to:** [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html), FtestMain, [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html), [FlowOrchestrationWorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestrationworkitem.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html), [ActionCadence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadence.html), [CallTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calltemplate.html), CustomEntityData

### LabelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the UserDefinedLabel record that the Item record is assigned to.

This field is a relationship field.
- **Relationship name:** Label
- **Relationship type:** relationship
- **Refers to:** [UserDefinedLabel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdefinedlabel.html)

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** Order of the assigned items for a given UserDefinedLabel record.

### SubjectOrName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** Name of the Item record. If it's a task, the value is the subject of the Item record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserDefinedLabelAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [UserDefinedLabelAssignmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

