---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57bf66e2e592fa2bfdebbf1215a3d57ee6e48e9c51f0c85370138c3cfb7aec30
title: ClaimItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-claimitem.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-claimitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a09ca2a3d32fb4c2f24ccc5ca2f9f186b1b04fe1e058e3e945c18abf5aae1af
products:
  - Automotive
---

# ClaimItem

Represents a defective asset that requires repair or replacement. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Warranty Lifecycle Management must be enabled.

## Fields

### `AssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The asset associated with the claim. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### `AssetUsageUnitOfMeasure`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the usage value of the asset. Possible values are: `Hours`, or `Miles`.

### `AssetUsageValue`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage value for the asset at the time of occurrence of the fault.

### `ClaimId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The parent claim that includes this claim item. This field is a relationship field.
-   **Relationship Name**: Claim
-   **Relationship Type**: Lookup
-   **Refers To**: Claim

### `FaultDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date of occurrence of the fault in the asset.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the claim item.

### `RepairDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date of repair of the asset.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ClaimItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ClaimItemFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [ClaimItemHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

