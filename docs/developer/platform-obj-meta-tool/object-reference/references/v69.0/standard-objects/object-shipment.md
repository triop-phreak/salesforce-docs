---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af5fe8e1d4700683c9529d386aefdab74a640ff935ab9fac6de956247d55247e
title: Shipment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shipment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24a31ff5509f5559e1560f5377bafe99d673d1cd0efd09e598530790e060039e
products:
  - Salesforce Platform
---
# Shipment

Represents the transport of inventory in field service or a shipment of order items in Order Management.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- At least one of these features must be enabled:

- Order Management
- Field Service
- B2B Commerce
- Consumer Goods Cloud Retail Execution

## Fields

### ActualDeliveryDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date the product was delivered.

### DeliveredToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The person or entity the product was delivered to.

This is a polymorphic relationship field.
- **Relationship name:** DeliveredTo
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### DeliveryMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The delivery method used for the shipment.
- **Relationship name:** DeliveryMethod
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverymethod.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Details not recorded in the provided fields

### DestinationLocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The place the product is to be delivered.

This is a relationship field.
- **Relationship name:** DestinationLocation
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### ExpectedDeliveryDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date the product is expected to be delivered.

### FulfillmentOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 48.0
- **Description:** The fulfillment order that the shipment belongs to.
- **Relationship name:** FulfillmentOrder
- **Relationship type:** relationship
- **Refers to:** [FulfillmentOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The order summary associated with the shipment.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### Provider

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The company or person making the transfer.

### ReturnOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** For a return Shipment, the associated ReturnOrder.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### ShipFromAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The place the product is coming from. The compound form of the ship to address. Read-only. For details on compound address fields, see Address Compound Fields.

### ShipFromCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the address where the shipment originates.

### ShipFromCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country of the address where the shipment originates.

### ShipFromCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the address where the shipment originates. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### ShipFromLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with Longitude to specify the precise geolocation of the address where the shipment originates. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### ShipFromLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with Latitude to specify the precise geolocation of the address where the shipment originates. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### ShipFromPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the address where the shipment originates.

### ShipFromState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the address where the shipment originates.

### ShipFromStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipFromStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street of the address where the shipment originates.

### ShipToAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The physical address where the shipment is delivered. The compound form of the ship to address. Read-only. For details on compound address fields, see Address Compound Fields.

### ShipToCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the address where the shipment is delivered.

### ShipToCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country of the address where the shipment is delivered.

### ShipToCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipToGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the address where the shipment is delivered. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### ShipToLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with Longitude to specify the precise geolocation of the address where the shipment is delivered. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### ShipToLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with Latitude to specify the precise geolocation of the address where the shipment is delivered. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

  **note:** This field is available in the API only.

### ShipToName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The shipment recipient.

### ShipToPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the address where the shipment is delivered.

### ShipToState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the address where the shipment is delivered.

### ShipToStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ShipToStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street of the address where the shipment is delivered.

### ShipmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the shipment.

### SourceLocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The field service location where the shipment originates.

This is a relationship field.
- **Relationship name:** SourceLocation
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the shipment. The picklist includes the following values, which can be customized:

- `Created`—Shipment has been created.
- `Delivered`—Shipment has been delivered.
- `In Transit`—Shipment is in transit.
- `Shipped`—Order has been shipped.
- `Voided`—Shipment has been cancelled.

### TotalItemsQuantity

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The total quantity of items included in the shipment. This value is calculated as the sum of the quantities of the shipment items in the shipment.

### TrackingNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Tracking number for the shipment.

### TrackingUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** URL of website used for tracking the shipment.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShipmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ShipmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ShipmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ShipmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ShipmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

