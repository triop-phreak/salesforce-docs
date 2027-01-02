---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5219b279217d0b245744e793a7b49c6a4c0739b4c1e8e737ccc6f7ad00a5a60
title: ProductTransfer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-producttransfer.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a4b30b6101d408445235af4cab99ce204030fe52f7fad9d1dd96ce42c2b2867
products:
  - Salesforce Platform
---
# ProductTransfer

Represents the transfer of inventory between locations in field service.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Details not recorded in the provided fields.

### DestinationLocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The place the product is to be delivered.

This is a relationship field.
- **Relationship name:** DestinationLocation
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### ExpectedPickupDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date the product is expected to be picked up.

### IsProduct2Serialized

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 50.0
- **Default value:** false

### IsReceived

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Checkbox identifying that the product was received.
- **Default value:** false

### IsSent

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Default value:** false

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Lookup field for the product associated with the product transfer.

This is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Product2TransferRecordMode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 54.0
- **Description:** If serialized, indicates when the serial number is recorded. It is visible on the product transfer as a read-only field depending on the field-level security. Possible values are:

- `SendAndReceive` —The serial number is recorded when sending or receiving.
- `ReceiveOnly` —The serial number is recorded when receiving only.

### ProductRequestId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Lookup field for the product request associated with the product transfer.

This is a relationship field.
- **Relationship name:** ProductRequest
- **Relationship type:** relationship
- **Refers to:** [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html)

### ProductRequestLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Lookup field for the product request line item associated with the product transfer.

This is a relationship field.
- **Relationship name:** ProductRequestLineItem
- **Relationship type:** relationship
- **Refers to:** [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html)

### ProductTransferNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-assigned number that identifies the product transfer.

### QuantityReceived

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Amount of product received at the destination location.

### QuantitySent

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Amount of product sent from the source location.

### QuantityUnitOfMeasure

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The units of the product, for example grams, liters, or units.

### ReceivedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Lookup field for the contact who received the product at the destination location.

This is a polymorphic relationship field.
- **Relationship name:** ReceivedBy
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ReturnOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The return order associated with the product transfer.

This is a relationship field.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### ReturnOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** The return order line item associated with the product transfer.

This is a relationship field.
- **Relationship name:** ReturnOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html)

### ServiceRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Relationship name:** ServiceRequest
- **Relationship type:** relationship
- **Refers to:** [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html)

### ShipmentExpectedDeliveryDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Lookup field for the shipment related to the product transfer.

### ShipmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Lookup field for the shipment related to the product transfer.

This is a relationship field.
- **Relationship name:** Shipment
- **Relationship type:** relationship
- **Refers to:** [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html)

### ShipmentStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Lookup field for the shipment related to the product transfer.

### ShipmentTrackingNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Lookup field for the shipment related to the product transfer.

### ShipmentTrackingUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Lookup field for the shipment related to the product transfer.

### SourceLocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Lookup field for the source location related to the product transfer.

This is a relationship field.
- **Relationship name:** SourceLocation
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### SourceProductItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Lookup field for the product item related to the product transfer.
- **Relationship name:** SourceProductItem
- **Relationship type:** relationship
- **Refers to:** [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Status of the product transfer.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductTransferChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ProductTransferFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProductTransferHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductTransferOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProductTransferShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

