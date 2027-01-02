---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f2737bb543437cb01c93569c1b1a903442cc0e14bf8255502f7f1840a375d05
title: ShipmentItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shipmentitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipmentitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5df8dca7f4174e9a048e77c7a6645ada3f7fa769cf8fa387ba8f911e05e3603
products:
  - Salesforce Platform
---
# ShipmentItem

Represents an order item included in a shipment.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- At least one of these features must be enabled:

- Order Management
- Field Service
- B2B Commerce
- Health Cloud Visit Inventory
- Consumer Goods Cloud Retail Execution

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the shipment item.

### ExpectedDeliveryDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Expected delivery date of the shipment that contains the shipment item.

### FulfillmentOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The FulfillmentOrderLineItem (fulfillment order product) corresponding to the shipment item.
- **Relationship name:** FulfillmentOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorderlineitem.html)

### OrderItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The OrderItemSummary (order product summary) corresponding to the shipment item.
- **Relationship name:** OrderItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The product represented by the shipment item.

This is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The quantity of products represented by the shipment item.

### ReturnOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** For a return ShipmentItem, the associated ReturnOrderLineItem.
- **Relationship name:** ReturnOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html)

### ShipmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** (Master-Detail) The shipment that contains the shipment item.

This is a relationship field.
- **Relationship name:** Shipment
- **Relationship type:** masterdetail
- **Refers to:** [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html)

### ShipmentItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the shipment item.

### TrackingNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The tracking number of the shipment that contains the shipment item.

### TrackingUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The tracking URL of the shipment that contains the shipment item.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShipmentItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ShipmentItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

