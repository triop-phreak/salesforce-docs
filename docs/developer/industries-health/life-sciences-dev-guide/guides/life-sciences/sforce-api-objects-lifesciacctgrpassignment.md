---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 948c6e8586f247a3c6f531a8ba52f5cecd7deda0640bff66f770163659b83ef6
title: LifeSciAcctGrpAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciacctgrpassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciacctgrpassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea0ba043c0b3e504886fcc940589a998b7dab3ee6e94966be93aa39dba657b5f
products:
  - Life Sciences
---

# LifeSciAcctGrpAssignment

Represents a junction between an account and actionable list. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The actionable list associated with the group assignment.

  This field is a relationship field.

- **Relationship Name**: ActionableList
- **Refers To**: ActionableList

### AssignmentReferenceRecId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The assortment or provider sample limit template associated with the group assignment.

  This field is a polymorphic relationship field.

- **Relationship Name**: AssignmentReferenceRec
- **Refers To**: ProviderSampleLimitTemplate

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the life sciences account group assignment.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciAcctGrpAssignmentChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [LifeSciAcctGrpAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeSciAcctGrpAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [LifeSciAcctGrpAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [LifeSciAcctGrpAssignmentShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
