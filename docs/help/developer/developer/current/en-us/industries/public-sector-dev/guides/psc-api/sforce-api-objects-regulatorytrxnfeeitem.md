---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57640b8e052bb34f6540f4de5a23462bee96e83123c10174acfe4255e5fd2fd4
title: RegulatoryTrxnFeeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-regulatorytrxnfeeitem.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-regulatorytrxnfeeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 057fc7dee9a8951996ef7605a463e6a8452344f8f2859c58177f3696daec2509
products:
  - Public Sector
---

# RegulatoryTrxnFeeItem

Represents the storage of specific fee items associated with your regulatory transaction fees. This object is available in API version 51.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalculationInfo

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The basis for calculating the fee for a line item. For example, when an extra fee is charged, this field provides reasons for the charge.

### Comments

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The additional details about a line item.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the regulatory transaction fee item.

### FeeAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The fee to be paid for a line item.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date that a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date that a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the line item such as an inspection fee or an extra fee.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the regulatory transaction fee item.

### RegulatoryTrxnFeeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The regulatory transaction fee associated with the line item.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

- [RegulatoryTrxnFeeItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

- [RegulatoryTrxnFeeItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

