---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27d62a515ea9550c871b90b38ece6b899f236eabe8824aea34529e0126f718f2
title: AssessmentTaskOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-assessmenttaskorder.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-assessmenttaskorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79c01c7c40f470b125221740737f6110d57af42c20d71a759a2fc2095bfff656
products:
  - Consumer Goods
---

# AssessmentTaskOrder

Define an order activity that the sales rep can perform during a visit to the stores. This object is available in API version 47.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()`

## Fields

### AssessmentTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the assessment task.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identifier for the assessment Indicator definition for the order creation task.

### OrderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the order

### RetailStoreId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the retail store.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

-   **[AssessmentTaskOrderFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed are available for the object.
-   **[AssessmentTaskOrderHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

