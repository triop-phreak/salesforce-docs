---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a89b35e5e2d7f44444224fa7d43c266029d1674a9dc6546cb62253e0e59d1c1
title: BenefitSpecialty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefitspecialty.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefitspecialty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a9690e1d4d2795c485b53fd8b8c0d940f80d5f48f536434505bf7c90c76953
products:
  - Public Sector
---

# BenefitSpecialty

Represents a junction between a benefit and a care specialty. The object maps the benefits provided to constituents with the specialties offered by the network of service providers. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org.

## Fields

### BenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The benefit associated with the benefit specialty record.

    This field is a relationship field.

-   **Relationship Name**: Benefit
-   **Relationship Type**: Lookup
-   **Refers To**: Benefit

### CareSpecialtyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care specialty associated with the benefit specialty record.

    This field is a relationship field.

-   **Relationship Name**: CareSpecialty
-   **Relationship Type**: Lookup
-   **Refers To**: CareSpecialty

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the benefit specialty.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [BenefitSpecialtyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BenefitSpecialtyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





