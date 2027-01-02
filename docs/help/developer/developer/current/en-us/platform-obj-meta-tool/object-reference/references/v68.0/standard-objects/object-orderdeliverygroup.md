---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9d02827e3b3fb96b5ec2476c22e494e2a8dcf1cdc54731928e1e9cee334cac2
title: OrderDeliveryGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderdeliverygroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e808bc87730c1126a77deefb46f31c79d115d1ef188ec44dc0ecf6b6f36def7
products:
  - Salesforce Platform
---
# OrderDeliveryGroup

A group of order items that share a delivery method and address. The delivery method and address are used during the fulfillment process, such as shipping as a gift, downloading, picking up in store, or shipping to a standard address

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access Commerce Orders entities, your org must have a Salesforce Order Management license. Commerce Orders entities are available only in Lightning Experience.

## Fields

### DeliverToAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The delivery group’s order items are delivered to this address. Created based on the values of the other `DeliverTo` fields.

### DeliverToCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** City address value. Sent to `DeliverToAddress`.

### DeliverToCompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0

### DeliverToCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Country address value. Sent to `DeliverToAddress`

### DeliverToCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeliverToFullFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeliverToFullInformalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeliverToFullLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### DeliverToFullMiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeliverToFullName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0

### DeliverToFullSalutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Possible values:**
  - **Dr.** — Dr.
  - **Mr.** — Mr.
  - **Mrs.** — Mrs.
  - **Ms.** — Ms.
  - **Prof.** — Prof.

### DeliverToFullSuffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeliverToGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Geocode accuracy address value. Sent to `DeliverToAddress`.

### DeliverToLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Latitude address value. Sent to `DeliverToAddress`.

### DeliverToLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Longitude address value. Sent to `DeliverToAddress`.

### DeliverToName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name of the delivery recipient. Sent to `DeliverToAddress`.

### DeliverToPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Postal Code address value. Sent to `DeliverToAddress`.

### DeliverToState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** State address value. Sent to `DeliverToAddress`.

### DeliverToStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DeliverToStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street address value. Sent to `DeliverToAddress`.

### DeliveryInstructions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 47.0
- **Description:** Text field for users to add other delivery instructions.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** User-defined description for this delivery group.

### DesiredDeliveryDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 47.0
- **Description:** The buyer’s target delivery date for the order items included in the delivery group.

### EmailAddress

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The buyer’s email address.

### GiftMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** An optional gift message that the buyer can define if they’re sending the order items as a gift to another recipient. Applies to all order items in the delivery group.

### GrandTotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The sum of the group’s total delivery amount and total tax amount.

### IsGift

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** All items in the delivery group are gifts.
- **Default value:** false

### OrderDeliveryGroupNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Unique number used for referencing this order delivery group.

### OrderDeliveryMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the order delivery method related to this order delivery group.
- **Relationship name:** OrderDeliveryMethod
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverymethod.html)

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent order for this order delivery group. An order can have multiple order delivery groups.
- **Relationship name:** Order
- **Relationship type:** masterdetail
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### PhoneNumber

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Phone number of the buyer.

### PromisedDeliveryDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Merchant-defined date that the items in this group will be delivered to the customer. Usually defined based on an estimated date from the shipping provider.

### RelatedDeliveryGroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The original delivery group. Used for reference in change order scenarios.
- **Relationship name:** RelatedDeliveryGroup
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroup.html)

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The sum of all adjustments (of type Delivery Charge) made to order items in the order delivery group.

### TotalAdjustmentAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The sum of all adjustments (of type Delivery Charge) made to order items in the order delivery group, including tax.

This is a gross tax field.

To access Commerce Orders fields, your org must have a Salesforce Order Management license. Commerce Orders fields are available only in Lightning Experience.

This field is available in API v49.0 and later.

### TotalAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The sum of all adjustments (of type Delivery Charge) made to tax lines for order items in the order delivery group.

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of all Total Amount fields (of type Delivery Charge) on order items within this delivery group. On an order item, the total amount equals the quantity multiplied by the unit price, including adjustments and tax.

### TotalLineAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The sum of order items (of the type Delivery Charge). On an order item, the total line amount equals the quantity multiplied by the unit price, before adjustments or tax.

### TotalLineAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The sum of all `TotalLineAmtWithTax` fields (of type Delivery Charge) on order items within this delivery group. On an order item, the total line amount with tax equals the quantity multiplied by the unit price, plus tax, before adjustments.

This is a gross tax field.

To access Commerce Orders fields, your org must have a Salesforce Order Management license. Commerce Orders fields are available only in Lightning Experience.

This field is available in API v49.0 and later.

### TotalLineTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The sum of all Total Line Tax Amount fields (of type Delivery Charge) on order items within this delivery group. On an order item, the total line tax amount equals the total tax for that line.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of all Total Tax Amount fields (of type Delivery Charge) on order items within this order delivery group.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderDeliveryGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrderDeliveryGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

