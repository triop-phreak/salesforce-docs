---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cbc2d1881d4cf3d0c9ca32f8c7f8ed5863dcfa22fa7562b0738c1ef8e5c6294
title: OrderItemRateCardEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-orderitemratecardentry.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemratecardentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b1b870a90c26417086c28e1425b8680d8e3808de006efbb3744afaf95e6a0b8
products:
  - Revenue Cloud
---

# OrderItemRateCardEntry

Represents the catalog and negotiated rates of a usage metric associated with an order item that's used to charge overage consumption. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### IsChosenRate

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this rate is the chosen rate for the associated binding target and usage resource (`true`) or not (`false`). The default value is `false`. Available in API version 64.0 and later.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number assigned to the order item rate card entry record.

### NegotiatedRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The base negotiated rate used to charge overage consumption.

### OrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent order item associated with the order item rate card entry.

This field is a relationship field.

-   **Relationship Name**: OrderItem
-   **Relationship Type**: Master-detail
-   **Refers To**: OrderItem (the master object)

### RateCardEntryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The rate card entry containing catalog rates that's associated with the order item rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateCardEntry
-   **Refers To**: RateCardEntry

### RateCardId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The rate card associated with the order item rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateCard
-   **Refers To**: RateCard

### RateUnitOfMeasureId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The standard unit of measure containing the unit for the negotiated rate that's associated with the order item rate card entry.

This field is a relationship field.

-   **Relationship Name**: RateUnitOfMeasure
-   **Refers To**: UnitOfMeasure

### UsageResourceId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The usage resource associated with the order item rate card entry.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Refers To**: UsageResource

