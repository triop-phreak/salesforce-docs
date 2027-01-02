---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b29e85ee062c7839fd9d06a53e998ca2092316c8dc59f26c233558f95e3a4b44
title: ProductLaborCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productlaborcode.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productlaborcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dc5572ef2d3dd6ccad21f57c594faf2082a752af88ee204e5443847658a8271
products:
  - Manufacturing
---

# ProductLaborCode

Represents a junction between the labor code that's applicable to a product or product family and the required standard effort. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LaborCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The labor code associated with the product or product family.

    This field is a relationship field.

-   **Relationship Name**: LaborCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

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
-   **Description**: The auto-generated number for the name of the product labor code.

### ProductFamily

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product family associated with the labor code.
-   **Possible values**:

    -   `None`

