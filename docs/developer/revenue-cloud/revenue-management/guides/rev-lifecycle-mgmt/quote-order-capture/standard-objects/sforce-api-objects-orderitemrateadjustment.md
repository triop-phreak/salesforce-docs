---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4639e7cec9c4f26f908071cf6b3b62887fc7c86c3e5d7aa1620ff22f8b1e07e
title: OrderItemRateAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-orderitemrateadjustment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemrateadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ee6af5065d2dbf94f7238f1af45673e078790aa9570aa914cff950ccc0117d2
products:
  - Revenue Cloud
---

# OrderItemRateAdjustment

Represents the negotiated rate adjustment for an order product. This object is available in API version 62.0 and later.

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
-   **Description**: The name of the order item rate adjustment.

### OrderItemRateCardEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent order item rate card entry associated with the order item rate adjustment.

This field is a relationship field.

-   **Relationship Name**: OrderItemRateCardEntry
-   **Relationship Type**: Master-detail
-   **Refers To**: OrderItemRateCardEntry (the master object)

### UpperBound

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity below which the adjustment must be applicable. For example, if you want the adjustment to be applicable when the quantity is 99 or less, set this value to 100.

