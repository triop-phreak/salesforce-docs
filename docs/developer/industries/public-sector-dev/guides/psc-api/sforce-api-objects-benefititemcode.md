---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad3060007907b2d9b27a8332d72b487060bf3bded43dd8487ee7db1dadc887e4
title: BenefitItemCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefititemcode.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefititemcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57f3def4fd5f6773a0df64f7a84a8b771692412eeddac608a514421b10cc6257
products:
  - Public Sector
---

# BenefitItemCode

Represents information about a code set or a code set bundle that identifies an item that is associated with a benefit. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org.

## Fields

### BenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the benefit record associated with the benefit code set bundle.

    This field is a relationship field.

-   **Relationship Name**: Benefit
-   **Relationship Type**: Lookup
-   **Refers To**: Benefit

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the benefit code set bundle is active (`true`) or not (`false`).
-   **Default value**: `false`

### ItemCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the code set or code set bundle record associated with the benefit item code.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ItemCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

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
-   **Description**: The name of the benefit code set bundle.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [BenefitItemCodeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [BenefitItemCodeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





