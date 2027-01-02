---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 084e3f1c4e0f0945bdb24fdc7f62d2904c6314b24e9879495bdf86a093fbef31
title: FulfillmentOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-fulfillmentorder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfillmentorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a612794d98f1d3814c1dca50e42537f25153675657d2fd5ac733d54365ad536d
products:
  - Salesforce Platform
---
# FulfillmentOrder

Represents a group of products, fees, and delivery charges on a single order that share the same fulfillment location, delivery method, and recipient. The FulfillmentOrderLineItems belonging to a FulfillmentOrder are associated with OrderItemSummary objects belonging to a single OrderSummary.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the Account or Person Account associated with the FulfillmentOrder. It represents the shopper in the storefront.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActivatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** Date and time when the fulfillment order was activated.

### BillToContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** ID of the Contact associated with the FulfillmentOrder. It represents the shopper in the storefront when not using person accounts.

This field is a relationship field.
- **Relationship name:** BillToContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### ClosedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** Date the FulfillmentOrder closed. Automatically entered.

### DeliveryDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The date and time when the FulfillmentOrder was delivered.

This field is a relationship field.

### DeliveryMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the DeliveryMethod used for this FulfillmentOrder.

This field is a relationship field.
- **Relationship name:** DeliveryMethod
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverymethod.html)

### FulfilledFromLocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Location handling this FulfillmentOrder.

This field is a relationship field.
- **Relationship name:** FulfilledFromLocation
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### FulfilledToAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Address of the recipient.

### FulfilledToCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address city.

### FulfilledToCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address country.

### FulfilledToCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ISO country code for the destination address to which the fulfillment order is shipped.

### FulfilledToEmailAddress

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Email address of the recipient.

### FulfilledToGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy of the geocode for the recipient address.
- **Possible values:**
  - **Address** — Address
  - **Block** — Block
  - **City** — City
  - **County** — County
  - **ExtendedZip** — ExtendedZip
  - **NearAddress** — NearAddress
  - **Neighborhood** — Neighborhood
  - **State** — State
  - **Street** — Street
  - **Unknown** — Unknown
  - **Zip** — Zip

### FulfilledToLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with FulfilledToLongitude to specify the precise geolocation of the recipient address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### FulfilledToLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with FulfilledToLatitude to specify the precise geolocation of the recipient address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### FulfilledToName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name on the recipient address.

### FulfilledToPhone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Phone number of the recipient.

### FulfilledToPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address postal code.

### FulfilledToState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address state.

### FulfilledToStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ISO state or province code for the destination address to which the fulfillment order is shipped.

### FulfilledToStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address street.

### FulfillmentOrderNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the FulfillmentOrder.

### GrandTotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, including adjustments and tax, of the products, fees, and delivery charges on the FulfillmentOrder. This amount includes all FulfillmentOrderLineItems associated with the FulfillmentOrder. This amount is equal to TotalAmount + TotalTaxAmount.

### InvoiceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Invoice associated with the FulfillmentOrder.

This field is a relationship field.
- **Relationship name:** Invoice
- **Relationship type:** relationship
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### IsReship

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates whether the FulfillmentOrder is for a reshipment. The default value is false.
- **Default value:** false

### IsSuspended

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the FulfillmentOrder is suspended. The default value is false.
- **Default value:** false

### ItemCount

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Sum of the quantities of the FulfillmentOrderLineItems included in the FulfillmentOrder.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the original Order that generated the FulfillmentOrder.

This field is a relationship field.
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the OrderSummary associated with the FulfillmentOrder.

This field is a relationship field.
- **Relationship name:** OrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### ProcessingTimeInMinutes

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** How many minutes it took to process the FulfillmentOrder, from the start of processing to completion.

### ServiceRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The service request associated with this fulfillment order.
- **Relationship name:** ServiceRequest
- **Relationship type:** relationship
- **Refers to:** [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html)

### StartFulfillmentDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The date and time when the fulfillment process was started for the FulfillmentOrder.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Status of the FulfillmentOrder. Each status corresponds to one status category, shown here in parentheses. You can customize the status picklist to represent your business processes, but the status category picklist is fixed because processing is based on those values. If you customize the status picklist, include at least one status value for each status category.

Default values are:
- **Possible values:**
  - **Allocated** — Allocated
  - **Assigned** — Assigned
  - **Cancelled** — Cancelled
  - **Draft** — Draft
  - **Fulfilled** — Fulfilled
  - **Pick Complete** — Pick Complete
  - **Pickpack** — Pickpack
  - **Printed** — Printed
  - **Rejected** — Rejected

### StatusCategory

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Status category of the FulfillmentOrder. Processing of the FulfillmentOrder depends on this value. Each status category corresponds to one or more statuses.
- **Possible values:**
  - **ACTIVATED** — ACTIVATED
  - **CANCELLED** — CANCELLED
  - **CLOSED** — CLOSED
  - **DRAFT** — DRAFT
  - **FULFILLING** — FULFILLING
  - **REJECTED** — REJECTED — Rejected This value is available in API v56.0 and later.

### TaxLocaleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** The system used to handle tax on the original Order associated with the FulfillmentOrder. Gross usually applies to taxes like value-added tax (VAT), and Net usually applies to taxes like sales tax.
- **Possible values:**
  - **Gross** — Gross
  - **Net** — Net

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of the price adjustments applied to the products on the FulfillmentOrder. This value only includes adjustments to FulfillmentOrderLineItems of type code Product, not adjustments to delivery charges or fees.

### TotalAdjustmentAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the price adjustments applied to the products on the Fulfillment Order, inclusive of tax. This value only includes adjustments to FulfillmentOrderLineItems of type code Product. This amount is equal to TotalAdjustmentAmount + TotalAdjustmentTaxAmount.

### TotalAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalAdjustmentAmount.

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Adjusted total, not including tax, of the FulfillmentOrderLineItems, including products, fees, and delivery charges, on the Fulfillment Order.

### TotalDeliveryAdjustAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount of the price adjustments applied to the delivery charges on the Fulfillment Order. This value only includes adjustments to FulfillmentOrderLineItems of type Delivery Charge.

### TotalDeliveryAdjustAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the price adjustments applied to the delivery charges on the Fulfillment Order, inclusive of tax. This value only includes adjustments to FulfillmentOrderLineItems of type Delivery Charge. This amount is equal to TotalDeliveryAdjustAmount + TotalDeliveryAdjustTaxAmount.

### TotalDeliveryAdjustTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalDeliveryAdjustAmount.

### TotalDeliveryAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total of the delivery charges on the FulfillmentOrder. This value only includes FulfillmentOrderLineItems of type Delivery Charge.

### TotalDeliveryAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the delivery charges on the FulfillmentOrder, inclusive of tax. This value only includes FulfillmentOrderLineItems of type Delivery Charge. This amount is equal to TotalDeliveryAmount + TotalDeliveryTaxAmount.

### TotalDeliveryTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalDeliveryAmount.

### TotalFeeAdjustAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Total amount of the price adjustments applied to the fees on the FulfillmentOrder. This value only includes adjustments to FulfillmentOrderLineItems of type Fee.

### TotalFeeAdjustAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Total amount of the price adjustments applied to the fees on the FulfillmentOrder, inclusive of tax. This value only includes adjustments to FulfillmentOrderLineItems of type Fee. This amount is equal to TotalFeeAdjustAmount + TotalFeeAdjustTaxAmount.

### TotalFeeAdjustTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Tax on the TotalFeeAdjustAmount.

### TotalFeeAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Total amount of the fees on the FulfillmentOrder, excluding adjustments and tax. This value only includes FulfillmentOrderLineItems of type Fee.

### TotalFeeAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Total price of the fees on the FulfillmentOrder, inclusive of tax. This value only includes FulfillmentOrderLineItems of type Fee. This amount is equal to TotalFeeAmount + TotalFeeTaxAmount.

### TotalFeeTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Tax on the TotalFeeAmount.

### TotalProductAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total price of the products on the FulfillmentOrder, excluding order adjustments, delivery charges, and fees. This value only includes FulfillmentOrderLineItems of type code Product.

### TotalProductAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total price of the products on the FulfillmentOrder, inclusive of tax. This value only includes FulfillmentOrderLineItems of type code Product. This amount is equal to TotalProductAmount + TotalProductTaxAmount.

### TotalProductTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalProductAmount.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalAmount.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Type of the FulfillmentOrder. Each type corresponds to one type category, shown here in parentheses. You can customize the type picklist to represent your business processes, but the type category picklist is fixed because processing is based on those values. If you customize the type picklist, include at least one type value for each type category.

Default values are:
- **Possible values:**
  - **Download** — Download
  - **Email** — Email
  - **In Store Pickup** — In Store Pickup
  - **Retail Store** — Retail Store
  - **Supplier** — Supplier
  - **Warehouse** — Warehouse

### TypeCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Type category of the FulfillmentOrder. Processing of the FulfillmentOrder depends on this value. Each type category corresponds to one or more types.
- **Possible values:**
  - **DIGITAL** — DIGITAL
  - **DROPSHIP** — DROPSHIP — Drop Ship
  - **PHYSICAL** — PHYSICAL

### ItemCountDecimal

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 69.0
- **Description:** Fractional-precision value of ItemCount, stored with up to four decimal places.

### RoutingReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** Reference returned by the Delivery Routing Engine. Use it to retrieve the routing explanation for this fulfillment order.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulFillmentOrderChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [FulfillmentOrderFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FulfillmentOrderOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FulfillmentOrderShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

