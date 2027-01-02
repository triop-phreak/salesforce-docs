---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48c4393bb4ffc5de46e7959ae40958f6aa204a544c74cd2a11ec9f6d3d99e527
title: ProductWarrantyTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-productwarrantyterm.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-productwarrantyterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d57dbfa79edb1040606b774b74d3c87a2740e520358be0bb085f9138bd0247d5
products:
  - Automotive
---

# ProductWarrantyTerm

Defines the relationship between a product or product family and a warranty term. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `CoveredProductFamily`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product family that the warranty term applies to. Possible value is:

-   `None`

### `CoveredProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the product that the warranty term applies to. This field is a relationship field.
-   **Relationship Name**: CoveredProduct
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product warranty term was last modified.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the product warranty term was last viewed.

### `ProductWarrantyTermNumber`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The identifier for this product warranty term.

### `WarrantyTermId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the associated warranty term. This field is a relationship field.
-   **Relationship Name**: WarrantyTerm
-   **Relationship Type**: Lookup
-   **Refers To**: WarrantyTerm

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ProductWarrantyTermChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ProductWarrantyTermFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ProductWarrantyTermHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

