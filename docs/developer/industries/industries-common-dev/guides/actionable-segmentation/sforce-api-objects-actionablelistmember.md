---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 164b4dbaac1c8337abbadf8ef3a2b9feaede0a29dd98d9e059b53bd50e317158
title: ActionableListMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistmember.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a84ada15d809152ea7da40f8455290c6cc4d56d1a26c4250df5e42ab9e553e97
products:
  - Industry Solutions
---

# ActionableListMember

Represents an individual actionable list item. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Access to this object requires the Industries Sales Excellence add-on and the Actionable Segmentation permission set license.

## Fields

### ActionableListId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The actionable list that's associated with the member.

  This field is a relationship field.

- **Relationship Name**: ActionableList
- **Relationship Type**: Lookup
- **Refers To**: ActionableList

### ActionableListMemberStatusId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the actionable list member.

  This field is a relationship field.

- **Relationship Name**: ActionableListMemberStatus
- **Relationship Type**: Lookup
- **Refers To**: ActionableListMemberStatus

### AdditionalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the actionable list member record created by combining the record's actionable list ID and reference record values. Available in API version 61.0 and later.

### AssignmentMethod

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The method used to assign members to an actionable list.
- **Possible values**:

  - `Automatic Assignment`—AutomaticAssignment
  - `Change Assignee`—ChangeAssignee
  - `Configure And Assign List`—ConfigureAndAssignList

### AssignmentStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The assignment status of an actionable list member.
- **Possible values**:

  - `Assigned`
  - `Failed`
  - `ToBeAssigned`
  - `Unassigned`

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO currency code for the postauthorization request.

  Available in API version 62.0 and later.

- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### InsertOperationOnSync

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value to determine whether the insert operation is allowed or not on an actionable list when the list synchronizes with a Data Cloud segment.

  Available in API version 62.0 and later.

- **Possible values**:

  - `Allowed`
  - `Not Allowed`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the actionable list member.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner that's associated with the actionable list member.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### RecordStatus

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The status of the actionable list member.

  Available in API version 61.0 and later.

- **Default value**: `Active`
- **Possible values**:

  - `Active`
  - `Inactive`

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The record of the reference object that's associated with the member.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Relationship Type**: Lookup
- **Refers To**: Account, Asset, Case, Contact, Lead, Opportunity

### SourceRecordStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the actionable list member record in the associated Data Cloud segment or other sources.

  Available in API version 61.0 and later.

- **Default value**: `new`
- **Possible values**:

  - `existing`
  - `new`
  - `removed`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionableListMemberChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ActionableListMemberFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListMemberHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ActionableListMemberOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ActionableListMemberShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
