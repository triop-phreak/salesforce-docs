---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c66f7099ec32d02c38ae428e6a51e4a234b21bf6c5b86dbd6b71f2e46626e3e
title: GoalDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-goaldefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-goaldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d291c490bf29d9b32f8eda7950530ec1405c288257e23adbead7699100dd6367
products:
  - Public Sector
---

# GoalDefinition

The definition of a care plan goal in the reusable PGI library that’s a part of Integrated Care Management. When instantiated, GoalDefinition records create GoalAssignment records that serve as goals in care plans. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The category that the defined goal belongs to.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the defined goal.

### IsCustomGoalNameRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a custom goal name is required for a goal assignment related to the goal definition.

  This field is available from API version 63.0 and later.

- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the record.

### OwnerId

- **Type**: Polymorphic lookup
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**:

  - Group
  - User

### ParentGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: This field is not used in Integrated Care Management.
- **Relationship Name**: ParentGoal
- **Relationship Type**: Lookup
- **Refers To**: GoalDefinition

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the goal defintion. This value indicates whether the defintion is active or not,.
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
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: This field is not used in Integrated Care Management.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [GoalDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [GoalDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [GoalDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
