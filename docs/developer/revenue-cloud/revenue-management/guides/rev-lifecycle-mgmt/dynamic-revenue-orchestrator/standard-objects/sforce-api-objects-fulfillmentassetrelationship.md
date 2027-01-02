---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 254f12a08b8bfeaf459540a09db5b92d7dace4fd8605a7534d7b1d9aeb8c10bc
title: FulfillmentAssetRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentassetrelationship.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be1936bcdf8e6c8adc348a617a5a2eb20d1be45952cf1c38b6831c0ef4ed394d
products:
  - Revenue Cloud
---

# FulfillmentAssetRelationship

Represents a relationship between two fulfillment assets. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssociatedFulfillAssetRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The role of the associated fulfillment asset.

Valid values are `BundleComponent` or `ClassificationComponent`—Product Classification Component.

### AssociatedFulfillmentAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the associated fulfillment asset.

This field is a relationship field.

-   **Relationship Name**: AssociatedFulfillmentAsset
-   **Refers To**: FulfillmentAsset

### EndTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time until when this asset relationship is valid.

### MainFulfillmentAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The name of the primary fulfillment asset.

This field is a relationship field.

-   **Relationship Name**: MainFulfillmentAsset
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentAsset (the master object)

### MainFulfillmentAssetRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The role of the primary fulfillment asset.

Valid value is `Bundle Parent`.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the fulfillment asset relationship.

### ProductRelationshipTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The type of relationship between two assets.

This field is a relationship field.

-   **Relationship Name**: ProductRelationshipType
-   **Refers To**: ProductRelationshipType

### StartTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time from when this asset relationship is valid.

