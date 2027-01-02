---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7acf99590741bee2db03a2053dabe70008ade7a03448c66b48a83e1799423a10
title: AssetWarranty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-assetwarranty.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assetwarranty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcd0e07ffd6d6bb70a125c9867ec37fc82b9124bf3f8a83ec92d5e83d691c683
products:
  - Automotive
---

# AssetWarranty

Defines the warranty terms applicable to an asset along with any exclusions and extensions. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `AssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the asset this asset warranty applies to. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### `AssetWarrantyNumber`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The identifier of the asset warranty record.

### `EndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this asset warranty expires.

### `ExchangeType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of exchange offered by this asset warranty. Possible values are: `Advance Exchange`, `Loaner`, or `Return Exchange`.

### `Exclusions`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of any exclusions.

### `ExpensesCovered`

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of expenses covered.

### `ExpensesCoveredEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which cover for expenses ends.

### `IsTransferable`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the asset warranty can be transferred to a new owner (`true`) or not (`false`). The default value is `false`.

### `LaborCovered`

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of labor covered.

### `LaborCoveredEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which cover for labor ends.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the asset warranty was last modified.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the asset warranty was last viewed.

### `PartsCovered`

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of parts covered.

### `PartsCoveredEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which cover for parts ends.

### `Pricebook2Id`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The price book item associated with this asset warranty term. This field is a relationship field.
-   **Relationship Name**: Pricebook2
-   **Relationship Type**: Lookup
-   **Refers To**: Pricebook2

### `StartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date on which cover under this asset warranty starts.

### `WarrantyTermId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the warranty term this asset warranty term extends. This field is a relationship field.
-   **Relationship Name**: WarrantyTerm
-   **Relationship Type**: Lookup
-   **Refers To**: WarrantyTerm

### `WarrantyType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of the asset warranty. Possible values are: `Repair`, `Standard`, or `Supplier`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AssetWarrantyFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [AssetWarrantyHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

