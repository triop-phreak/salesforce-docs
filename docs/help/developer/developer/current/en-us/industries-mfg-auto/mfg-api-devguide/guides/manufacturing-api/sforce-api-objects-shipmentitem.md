---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c40396ee388d0645eb30ce8a6d245a6a7f0be81fc7e2ea1b470eefec363ab31a
title: ShipmentItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-shipmentitem.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-shipmentitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5737b7c7665b0e7b8d729695ae9720fdec82cf72c684ad0b051c151cd2bc2655
products:
  - Manufacturing
---

# ShipmentItem

Represents a product that’s included in a shipment. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the shipment item.

### ExpectedDeliveryDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Expected delivery date of the shipment that contains the shipment item.

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the shipment item.

    This field is a relationship field.

-   **Relationship Name**: Product2
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### Quantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The quantity of products represented by the shipment item.

### ReturnOrderLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The return order line item associated with the shipment item that’s part of a return shipment.

### ShipmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The shipment that contains the shipment item.

    This field is a relationship field.

-   **Relationship Name**: Shipment
-   **Relationship Type**: Lookup
-   **Refers To**: Shipment

### ShipmentItemNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number identifying the shipment item.

### TrackingNumber

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The tracking number of the shipment that contains the shipment item.

### TrackingUrl

-   **Type**: url
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The tracking URL of the shipment that contains the shipment item.

