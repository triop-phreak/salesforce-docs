---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e03dbb6691fe14563035c88fe29b45d9cde2afb924100e2ffb6553f2c223ef17
title: AssetActionSrcPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-assetactionsrcpriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-assetactionsrcpriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 424ce073e4453fa1d91af3c739f9f6c8e12ba90bc103c33db2d28407b8131328
products:
  - Revenue Cloud
---

# AssetActionSrcPriceAdjustment

Each row represents a junction between an asset and the calculated price adjustment that's applied to an asset. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### AdjustmentValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort
-   **Description**: The value of the price adjustment that was applied to the asset.

### AppliedPriceAdjustmentDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort
-   **Description**: The date and time on which the price adjustment was applied to the asset.

### AssetActionSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the asset action source related to the asset for which the price adjustment was applied.

This field is a relationship field.

-   **Relationship Name**: AssetActionSource
-   **Relationship Type**: Master-detail
-   **Refers To**: AssetActionSource (the master object)

### AssetId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the asset that this price adjustment applies to.

This field is a relationship field.

-   **Relationship Name**: Asset
-   **Refers To**: Asset

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the asset price adjustment record.

### PriceAdjustmentCauseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the record that caused the price adjustment.

This field is a polymorphic relationship field.

-   **Relationship Name**: PriceAdjustmentCause
-   **Refers To**: Promotion

### PriceAdjustmentSource

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the source of price adjustment.

Possible values are `Discretionary`—Reserved for future use, `Promotion`, `Rule`—Reserved for future use, or `System`—Reserved for future use.

### PrioritySequence

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The priority sequence of the applied price adjustment.

