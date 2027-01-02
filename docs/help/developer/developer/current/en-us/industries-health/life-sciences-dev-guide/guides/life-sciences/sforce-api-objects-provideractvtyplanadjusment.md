---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a1556e7c512c983f7beccb0fb79a5fa145029d5fc23af6c72d8925b809a324c
title: ProviderActvtyPlanAdjusment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-provideractvtyplanadjusment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-provideractvtyplanadjusment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d8b00d92bb1760f02c1dc18315ca5beccc562f85a7686227c34b42d84371357
products:
  - Life Sciences
---

# ProviderActvtyPlanAdjusment

Represents the details of the adjustment requests for an activity plan. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account associated with the activity plan adjustment request.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### ActivityPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The activity plan associated with the activity plan adjustment request.

  This field is a relationship field.

- **Relationship Name**: ActivityPlan
- **Refers To**: ActivityPlan

### AdjustmentReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the activity plan adjustment request.

### AdjustmentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The purpose of the activity plan adjustment request.
- **Possible values**:

  - `Add`
  - `Reset`
  - `Update`

### AssigneeGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Assignee's activity goals set by the assignee.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last viewed the record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the activity plan adjustment request.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the provider activity plan adjustment.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProviderActivityMeasureTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Type of activity associated with the activity plan adjustment request.

  This field is a relationship field.

- **Relationship Name**: ProviderActivityMeasureType
- **Refers To**: ProviderActivityMeasureType

### ProviderActvtyGoalMeasureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The provider activity goal measure associated with the activity plan adjustment request.

  This field is a relationship field.

- **Relationship Name**: ProviderActvtyGoalMeasure
- **Refers To**: ProviderActivityGoalMeasure

### ReviewerGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Assignee's activity goals set by the reviewer.

### ShouldRsetActvtyGoalMeas

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether the account must be removed from all activity plans.
- **Default value**: `false`

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the activity plan adjustment request.
- **Possible values**:

  - `Approved`
  - `Rejected`
  - `Submitted`

### StatusChangeReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the rejected activity plan adjustment request.

### TerritoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The territory associated with the activity plan being adjusted.

  This field is a relationship field.

- **Relationship Name**: Territory
- **Refers To**: Territory2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderActvtyPlanAdjusmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProviderActvtyPlanAdjusmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ProviderActvtyPlanAdjusmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ProviderActvtyPlanAdjusmentShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
