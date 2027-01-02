---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 377200354fd3c9b1439ac7d4635adb28c92a8348b3dd0a5ed63decd10df61247
title: QuoteLineRateAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-quotelinerateadjustment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelinerateadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 647d522624d50a21ca7dac08a2e6c81a2dae576c0e37e8f8c9af19edc2323996
products:
  - Revenue Cloud
---

# QuoteLineRateAdjustment

Represents the negotiated rate adjustment for a quote line item. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### AdjustmentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of rate adjustment.

Possible values are `Amount`, `Override`, or `Percentage`

### AdjustmentValue

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The value of the adjustment.

### LowerBound

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The minimum quantity for the adjustment to be applicable.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the quote line rate adjustment record.

### QuoteLineRateCardEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent quote line rate card entry associated with the quote line rate adjustment.

This field is a relationship field.

-   **Relationship Name**: QuoteLineRateCardEntry
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineRateCardEntry (the master object)

### UpperBound

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity below which the adjustment must be applicable. For example, if you want the adjustment to be applicable when the quantity is 99 or less, set this value to 100.

