---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af72af53e914f394527bf51aa4087b52ffce7a76c3b491906598d698c28845a9
title: CareBarrierDeterminant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/api/objects/sforce-api-objects-carebarrierdeterminant.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carebarrierdeterminant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e367fc49e68e714b88e631d3aa9d1c7fc1d5ec6634b46aeb922b4e1131e23b62
products:
  - Life Sciences
---

# CareBarrierDeterminant

Represents the relationship of a barrier to a determinant for a patient or member. Available in API version 45.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### CareBarrierId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the care barrier associated with this record.

  This is a relationship field.

- **Relationship Name**: CareBarrier
- **Relationship Type**: Lookup
- **Refers To**: CareBarrier

### CareDeterminantId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the care determinant associated with this record.

  This is a relationship field.

- **Relationship Name**: CareDeterminant
- **Relationship Type**: Lookup
- **Refers To**: CareDeterminant

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the relationship between the barrier and the determinant. For example, `Mold growth in home - Housing`.

### OwnerId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The ID of the user who owns this record.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [CareBarrierDeterminantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 60.0)

  - : Change events are available for the object.

- [CareBarrierDeterminantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [CareBarrierDeterminantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [CareBarrierDeterminantOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [CareBarrierDeterminantShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
