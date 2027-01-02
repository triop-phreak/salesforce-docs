---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a9930e5604029ea355b7dd31eef8d929cfddaf09a13bdedb3b48fde7a148102
title: LifeSciMetadataCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescimetadatacategory.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescimetadatacategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43eec1b3290b7c0c757ece7bac46fa9fcb5d27893b9fb575ab6a312946c64c0f
products:
  - Life Sciences
---

# LifeSciMetadataCategory

Represents the category that Life Sciences configuration records are organized into. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The category used to organize the Life Sciences configuration records.
- **Possible values**:

  - `AccountDynamicListConfiguration`
  - `AccountFilterConfig`
  - `AccountListActions`
  - `AccountSearchPreferences`
  - `ActivityPlanJob`
  - `EmailSettings`
  - `ExternalSearchSettings`
  - `InventoryManagementProfileSettings`
  - `PresentationSettings`
  - `ProviderVisitSettings`
  - `SampleLimitSettings`

### CategoryLabel

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The custom label for the category.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the category record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The category type.
- **Possible values**:

  - `Hierarchical`
  - `List`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciMetadataCategoryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeSciMetadataCategoryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [LifeSciMetadataCategoryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
