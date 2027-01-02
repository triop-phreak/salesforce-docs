---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ef93b917c04aa7f36385bcb7cd065c536c2a845ddbc6a40fe15dd82de6ce355
title: GoalDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-goaldefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/sforce-api-objects-goaldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6a2086605c1e7e29e147498546c3504de612e5744e7f2ccfd1347da63c725af
products:
  - Nonprofit
---

# GoalDefinition

Represents a goal or a business objective that’s used as a reference. When instantiated, GoalDefinition records create GoalAssignment records that serve as goals in care plans.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

This object has the following fields.

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category that the defined goal belongs to.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the defined goal.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the goal definition record.

### OwnerId

- **Type**: Polymorphic lookup
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of this goal definition record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**:

  - Group
  - User

### ParentGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the parent record.

  This field is a relationship field.

- **Relationship Name**: ParentGoal
- **Relationship Type**: Lookup
- **Refers To**: GoalDefinition

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the goal defintion.
- **Default value**: `Active`
- **Possible values**:

  - `Active`
  - `Inactive`

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the defined goal.
- **Default value**: `Individual`
- **Possible values**:

  - `Individual`—Intermediate Goal
  - `Strategic`—Top Goal

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the usage type of the defined goal.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GoalDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GoalDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GoalDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
