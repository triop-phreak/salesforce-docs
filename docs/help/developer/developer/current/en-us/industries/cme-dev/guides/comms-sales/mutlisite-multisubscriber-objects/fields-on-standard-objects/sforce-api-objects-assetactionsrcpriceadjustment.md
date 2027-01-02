---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76e2d21afeec16994629c5fd84b85057f77039b167e460ba9a9d51f44cb6b90c
title: AssetActionSrcPriceAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/fields-on-standard-objects/sforce-api-objects-assetactionsrcpriceadjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-assetactionsrcpriceadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf295ccb3d0faece615067bb2a3c834b2f14e27bb130e4512ee46a80326a936f
products:
  - Industry Solutions
---

# AssetActionSrcPriceAdjustment

Each row represents a junction between an asset and the calculated price adjustment that's applied to an asset.  This object is available in API version 68.0 and later.

Reserved for future usage information.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdjCommitmentEndDateTime

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the adjustment commitment ends.

### AdjEffectiveEndDateTime

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The effective date and time when the adjustment started.

### AdjEffectiveStartDateTime

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The effective date and time when the adjustment ended.

### AppliedAdjustmentAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount deducted when the adjustment is applied.
