---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 558db9c165e46d5748694dd73ffc278c0a0f4029cf0c03e6f0dddaefadc9f8c0
title: LeadLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-leadlineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-leadlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 066ddcaf8d8bd2e7dc398843080dc28712c56ce9c0f8dba88e0419ad00322364
products:
  - Automotive
---

# LeadLineItem

Represents items such as vehicles, accessories, and parts that a lead is interested in. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `ApprovalStatus`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The approval status of the associated product. Possible values are: `Approved`, `In Review`, `On Hold`, or `Rejected`.

### `AssetIdentificationNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier of the associated product, such as a vehicle identification number or serial number of an accessory.

### `Classification`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the classification type of the associated item such as new, used, or refurbished. Possible values are: `New`, `Refurbished`, or `Used`.

### `Condition`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the condition of the associated item, such as excellent, fair, or unknown. Possible values are: `Excellent`, `Fair`, `Good`, `Poor`, or `Unknown`.

### `InterestType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the lead's interest type such as buying an item, selling an item, leasing an item, and so on. Possible values are:

-   `Buy`
-   `Lease`
-   `Sell`
-   `TestDrive`—Test Drive
-   `TradeIn`—Trade-In

### `ItemType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of item that the lead is interested in, such as a vehicle, parts of a vehicle, other accessories, and so on. Possible values are: `Accessory`, `Part`, `Service`, or `Vehicle`.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### `LeadId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent Lead record that's associated with this line item. This field is a relationship field.
-   **Relationship Name**: Lead
-   **Relationship Type**: Lookup
-   **Refers To**: Lead

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the lead line item.

### `PriceType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of price, such as quote, offer, or appraisal, associated with the item. Possible values are:

-   `AppraisedCost`— Appraised Cost
-   `AskingPrice`— Asking Price
-   `InvoiceCost`— Invoice Cost
-   `MSRP`— Manufacturer's Suggested Retail Price
-   `OfferPrice`— Offer Price
-   `QuotePrice`— Quote Price

### `ProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Product record associated with this line item. This field is a relationship field.
-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### `Quantity`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of units of the item that the lead is interested in.

### `UnitPrice`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price per unit of the associated product.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [LeadLineItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [LeadLineItemFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [LeadLineItemHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

