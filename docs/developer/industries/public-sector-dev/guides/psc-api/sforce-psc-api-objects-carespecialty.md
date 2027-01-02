---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6eb71f2c5c013b48d84b817e12257a0c64b323a232802cf08bed5badbcf54da
title: CareSpecialty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-carespecialty.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-carespecialty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d800c03c9b891bd197f26080b64e4df01dec5d3e2b777cf3d352f7e1da8e4c
products:
  - Public Sector
---

# CareSpecialty

Represents a listing of provider specialty codes and descriptions.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org. To access the object, you need the Provider Management Access permission set or the Provider Management permission set license. Partner users need the Provider Management for Partner permission set or permission set license.

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Description of the specialty.

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this specialty is effective.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, , ,
-   **Description**: The date on which this specialty is no longer effective.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup Sort, Update
-   **Description**: Name of the specialty master record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort,
-   **Description**: The ID of the user who owns this record.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### SpecialtyCode

-   **Type**: string
-   **Properties**: Create, Filter, , idLookup, Nillable, Sort, Update
-   **Description**: Code for the specialty.

### SpecialtyType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of care specialty.
-   **Possible values**:

    -   `Food and Nutrition`
    -   `Housing and Maintenance`
    -   `Goods`
    -   `Transit`
    -   `Health`
    -   `Money`
    -   `Care`
    -   `Education`
    -   `Employment`
    -   `Legal`

### SpecialtyUsage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether this specialty is related to the practitioner, the organization, or both.
-   **Possible values**:

    -   `Practitioner`
    -   `Provider`
    -   `Both`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [CareSpecialtyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CareSpecialtyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CareSpecialtyOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CareSpecialtyShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

