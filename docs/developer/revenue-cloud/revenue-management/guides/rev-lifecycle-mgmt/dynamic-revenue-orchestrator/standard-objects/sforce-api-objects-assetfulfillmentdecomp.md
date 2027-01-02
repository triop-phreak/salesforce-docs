---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07cf4e258e7e624ef1de0b0c9fdfbf884fdc9238032056c77c6051dd234dc16d
title: AssetFulfillmentDecomp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-assetfulfillmentdecomp.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-assetfulfillmentdecomp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38d7ecec9717931faac9e3c7b44a586614164cbf32608fba172ef98b5615cf96
products:
  - Revenue Cloud
---

# AssetFulfillmentDecomp

Represents the relationship between an ordered asset and its corresponding fulfillment asset. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### FulfillmentSourceAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The identifier of the relationship between an asset and a fulfillment asset.

This field is a polymorphic relationship field.

-   **Relationship Name**: FulfillmentSourceAsset
-   **Refers To**: Asset, FulfillmentAsset

### FulfillmentTargetAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The identifier of the target asset that's being fulfilled.

This field is a relationship field.

-   **Relationship Name**: FulfillmentTargetAsset
-   **Refers To**: FulfillmentAsset

### IsUsedForFulfmtAssetActivation

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if internal jobs are allowed to activate the related fulfillment asset. The default value is true.

This field is available in API version 6.0 and later.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the asset that's being fulfilled.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the request record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of relationship between an asset and a fulfillment asset.

Valid values are `SourceBundleRoot` or `SourceLineItem`.

### SegmentIdentifier

-   **Type**: string
-   **Properties**: Create, Group, Nillable, Sort,
-   **Description**: The ID of the ramp segment associated with the asset state period.

This field is available in API version 63.0 and later in orgs that have Revenue Management when the Ramp Deals setting is enabled.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the fulfillment asset.

Valid values are `Active` or `Inactive`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[AssetFulfillmentDecompHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object starting API version 65.0.

**[AssetFulfillmentDecompShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

