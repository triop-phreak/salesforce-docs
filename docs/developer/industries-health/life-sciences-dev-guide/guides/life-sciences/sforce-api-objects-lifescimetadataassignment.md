---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2a0ecde6671d307412f59f395065743a71f88e2df4a18dfeb1c20b9697bf6b9
title: LifeSciMetadataAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescimetadataassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescimetadataassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e7de5663fcc1f22091c631e9c9b7ecf9f9ab335e14c32192960f11f9ec541ef
products:
  - Life Sciences
---

# LifeSciMetadataAssignment

Represents the assignments for a Life Sciences configuration record. This object is a child of LifeSciMetadataRecord. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedToId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The profile or user associated with the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: AssignedTo
- **Relationship Type**: Lookup
- **Refers To**: Profile, User

### AssignmentApiName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: Required. The API name of the assignment record.

### AssignmentLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Specifies the level of the assignment.
- **Possible values**:

  - `Profile`
  - `User`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LifeSciMetadataRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The configuration record associated with the assignment.

  This field is a relationship field.

- **Relationship Name**: LifeSciMetadataRecord
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciMetadataRecord (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the assignment record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciMetadataAssignmentFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for tracked fields of the object.

- [LifeSciMetadataAssignmentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
