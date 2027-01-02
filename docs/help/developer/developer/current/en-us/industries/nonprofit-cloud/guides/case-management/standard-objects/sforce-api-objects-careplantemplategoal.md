---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca940f4b8153f9f590cb08a117b30f552f57b1932b4d0ee3f2fa058db990d363
title: CarePlanTemplateGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-careplantemplategoal.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-careplantemplategoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32851cf78716bb4aff46a092034f790d14e7e6b26b8422a1b449f1de22d03c7c
products:
  - Public Sector
---



# CarePlanTemplateGoal

Represents a junction between a care plan template and a goal definition. This object stores the goal details of a care plan template. This object is available in API version 55.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CarePlanTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The care plan template associated with the care plan template goal.

  This is a relationship field.

- **Relationship Name**: CarePlanTemplate
- **Relationship Type**: Master-Detail
- **Refers To**: CarePlanTemplate

### GoalDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The goal definition associated with the care plan template goal.

  This is a relationship field.

- **Relationship Name**: GoalDefinition
- **Relationship Type**: Lookup
- **Refers To**: GoalDefinition

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the care plan template goal.

### Priority

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the priority of the care plan template goal.
- **Possible values**:

  - `High`
  - `Low`
  - `Medium`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CarePlanTemplateGoalChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [CarePlanTemplateGoalFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CarePlanTemplateGoalHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [CarePlanTemplateGoalOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [CarePlanTemplateGoalShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
