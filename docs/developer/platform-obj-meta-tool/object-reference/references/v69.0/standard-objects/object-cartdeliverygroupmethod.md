---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b770a32b4318591ae5e7f672e27805a47745f662134b180faad989b6bd21c120
title: CartDeliveryGroupMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cartdeliverygroupmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartdeliverygroupmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b73c880c5ae238ca73c2c94c11a8c6670b610bbebacd84e2933ec21d8f376b53
products:
  - Salesforce Platform
---

# CartDeliveryGroupMethod

Represents the selected delivery method for a cart delivery group used in Lightning B2B Commerce checkout.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CartDeliveryGroupMethod object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustedShippingFee

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** Shipping fee, including `TotalAdjustmentAmount`, for the delivery method.

### Carrier

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The carrier that the buyer chose for their delivery method. Values are defined based on the user’s shipping service.

### CartCheckoutSessionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID used to identify your cart checkout session.
- **Relationship name:** CartCheckoutSession
- **Relationship type:** relationship
- **Refers to:** [CartCheckoutSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartcheckoutsession.html)

### CartDeliveryGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the cart delivery group associated with the checkout session.
- **Relationship name:** CartDeliveryGroup
- **Relationship type:** relationship
- **Refers to:** [CartDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartdeliverygroup.html)

### ClassOfService

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The carrier class of service that the buyer chose for their delivery method. Values are defined based on the user’s shipping service.

### DeliveryMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the selected order delivery method.
- **Relationship name:** DeliveryMethod
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverymethod.html)

### ExternalProvider

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the external shipping method provider. Optional field.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Assign new delivery groups to active delivery methods. The default value is `False`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the delivery method.

### ProcessTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Merchant-specified process time for the delivery method. Process time includes the time between when an order is placed and when the shipment is given to the shipping carrier.

### ProcessTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Unit of time used to define `ProcessTime`.
- **Possible values:**
  - **Days** — Days
  - **Hours** — Hours
  - **Weeks** — Weeks

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Optional. This product represents a delivery charge order product for a delivery using this delivery method. For example, you could create a product that represents an overnight express charge and assign it to an overnight express delivery method. If your store uses [Salesforce Native Shipping](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_native_shipping.htm&type=5), the `ProductId` is selected from a non-variation product with `Shipping` in its name. The term `Shipping` in a product name isn’t localized. If no matching product is found, a random non-variation product is used.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Reference number for an external delivery method.

### ShippingFee

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** Shipping fee associated with the delivery method. Required field.

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The adjustment amount of a promotion applicable to the delivery method.

### TransitTimeMax

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Maximum estimate of transit time for the delivery method. Transit time includes the time between when a shipping carrier receives a shipment and when the shipment arrives at the delivery address.

### TransitTimeMin

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Minimum estimate of transit time for the delivery method. Transit time includes the time between when a shipping carrier receives a shipment and when the shipment arrives at the delivery address.

### TransitTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Unit of time used to define `TransitTimeMax` and `TransitTimeMin`.
- **Possible values:**
  - **Days** — Days
  - **Hours** — Hours
  - **Weeks** — Weeks

### WebCartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the WebCart associated with the cart delivery group method. Required field.
- **Relationship name:** WebCart
- **Relationship type:** masterdetail
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

## Usage

Use the CartDeliveryGroupMethod object to give commerce buyers the ability to choose a delivery method for a cart delivery group. Shipping integrations populate the delivery options that are available for a cart delivery group.

