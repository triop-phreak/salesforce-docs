---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab8c6b6c4e5b0568a48a5d67009f78a80b4e9fc40526ab2802555f029a88f475
title: PickTicketProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-pickticketproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticketproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e793f40ab5b319d71c60af94f39defd0570d72457f0db9c1eb61555a31ff6c
products:
  - Salesforce Platform
---
# PickTicketProduct

Represents a quantity of a product to be picked as part of a PickTicket. It can include quantities for multiple FulfillmentOrders.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with an Order Management Growth license.

## Fields

### PickTicketId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the PickTicket associated with the PickTicketProduct.

This field is a relationship field.
- **Relationship name:** PickTicket
- **Relationship type:** masterdetail
- **Refers to:** [PickTicket](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pickticket.html)

### PickTicketProductNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the PickTicketProduct.

### PickedQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Quantity of the PickTicketProduct that has been picked.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the product associated with the PickTicketProduct.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Product code of the product associated with the PickTicketProduct.

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Total quantity that’s requested to be picked of the associated product.

### RejectReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The reason why some or all of the requested quantity isn’t being picked.
- **Possible values:**
  - **Defected** — Defected
  - **Other** — Other
  - **Out of stock** — Out of stock

### RejectedQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The requested quantity that hasn’t been picked. When the status category of the associated PickTicket is set to `Completed`, this value is automatically calculated as `Quantity` - `PickedQuantity`.

### StockKeepingUnit

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The stock keeping unit (SKU) of the associated product.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PickTicketProductFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

