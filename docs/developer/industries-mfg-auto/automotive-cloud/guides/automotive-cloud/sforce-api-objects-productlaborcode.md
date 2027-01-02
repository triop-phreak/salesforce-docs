---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a08b7c6b1747deb642bdc6fd55341f69dd576b5f7f571871030eb5dba56df295
title: ProductLaborCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-productlaborcode.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-productlaborcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 095701bb1787495aa10abbdf91e850a2657a70e8c9389a064acf7c874ce544bd
products:
  - Automotive
---

# ProductLaborCode

Represents a junction between the labor code that's applicable to a product or product family and the required standard effort. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `LaborCodeId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The labor code associated with the product or product family. This field is a relationship field.
-   **Relationship Name**: LaborCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated number for the name of the product labor code.

### `ProductFamily`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product family associated with the labor code. Possible value is:

-   `None`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ProductLaborCodeFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ProductLaborCodeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

