---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6645fc940d567381d5dcfaa6fec2161c49df3e90e4f7b3d396d7572d58e3c88
title: OrderDeliveryGroupSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderdeliverygroupsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroupsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 738bf81284479427de721c7d65f86a5e8d3486aced6346ac5693a76e1baac4c0
products:
  - Salesforce Platform
---
# OrderDeliveryGroupSummary

Represents the current properties and state of a group of OrderItemSummaries, belonging to one OrderSummary, to be fulfilled using the same delivery method and delivered to the same address. A single shipment can include them all, but that isn’t guaranteed. Corresponds to one or more order delivery group objects, consisting of an original object and any change objects applicable to it.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce license is enabled.

## Fields

### DeliverToAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Address of the recipient. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### DeliverToCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address city.

### DeliverToCompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The name of the company where the order is delivered.

### DeliverToCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address country.

### DeliverToCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ISO country code for the delivery destination address associated with this order delivery group summary.

### DeliverToFullFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** First name of the recipient at the delivery address.

### DeliverToFullInformalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Informal or preferred name of the recipient at the delivery address, used for casual address in communications.

### DeliverToFullLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Last name of the recipient at the delivery address.

### DeliverToFullMiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Middle name of the recipient at the delivery address.

### DeliverToFullName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The recipient's full name.

### DeliverToFullSalutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Salutation or honorific title for the recipient at the delivery address, used when addressing the recipient formally.
- **Possible values:**
  - **Dr.** — Dr.
  - **Mr.** — Mr.
  - **Mrs.** — Mrs.
  - **Ms.** — Ms.
  - **Prof.** — Prof.

### DeliverToFullSuffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name suffix of the recipient at the delivery address, such as a generational or professional designation.

### DeliverToGeocodeAccuracy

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

### DeliverToLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with FulfilledToLongitude to specify the precise geolocation of the recipient address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### DeliverToLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with FulfilledToLatitude to specify the precise geolocation of the recipient address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### DeliverToName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Name on the recipient address. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### DeliverToPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address postal code.

### DeliverToState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address state.

### DeliverToStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ISO state or province code for the delivery destination address associated with this order delivery group summary.

### DeliverToStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Recipient address street.

### DeliveryInstructions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Special instructions for the delivery. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the OrderDeliveryGroupSummary.

This field can be edited.

### DesiredDeliveryDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Desired date for delivery. This field is informational, available for customizations. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### EmailAddress

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Email address of the recipient. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### GiftMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Gift message to include. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### GrandTotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, including adjustments and tax, of the delivery charges associated with the OrderDeliveryGroupSummary. This value only includes OrderItemSummaries of type code Charge.

### IsGift

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the OrderDeliveryGroupSummary represents a gift. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.
- **Default value:** false

### OrderDeliveryGroupSummaryNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** ID of the OrderDeliveryGroupSummary.

### OrderDeliveryMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the order delivery method specified for the OrderDeliveryGroupSummary. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.
- **Relationship name:** OrderDeliveryMethod
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverymethod.html)

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the OrderSummary associated with the OrderDeliveryGroupSummary.
- **Relationship name:** OrderSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### OriginalOrderDeliveryGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the original order delivery group associated with this summary object. Nillable=true only if the associated order summary is unmanaged. For managed order summaries, nillable=false.
- **Relationship name:** OriginalOrderDeliveryGroup
- **Relationship type:** relationship
- **Refers to:** [OrderDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderdeliverygroup.html)

### PhoneNumber

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Phone number of the recipient. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### PromisedDeliveryDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Promised date for delivery. This field is informational, available for customizations. Users with the Edit Delivery Information user permission can modify this field.

If the `OrderLifeCycleType` field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total price adjustments applied to delivery charges associated with the OrderDeliveryGroupSummary. This value only includes adjustments to OrderItemSummaries of type code Charge.

### TotalAdjustmentAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total amount of the price adjustments applied to the delivery charges associated with the OrderDeliveryGroupSummary, inclusive of tax. This amount is equal to TotalAdjustmentAmount + TotalAdjustmentTaxAmount.

### TotalAdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalAdjustmentAmount.

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, including adjustments but not tax, of the delivery charges associated with the OrderDeliveryGroupSummary. This value only includes adjustments to OrderItemSummaries of type code Charge.

### TotalLineAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total, not including adjustments or tax, of the delivery charges associated with the OrderDeliveryGroupSummary.

### TotalLineAmtWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Total of the delivery charges associated with the OrderDeliveryGroupSummary, inclusive of tax. This amount is equal to TotalLineAmount + TotalLineTaxAmount.

### TotalLineTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalLineAmount.

### TotalTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Tax on the TotalAmount.

### ChannelDlvrOptionIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 69.0
- **Description:** Identifier of the delivery option in the external sales channel.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderDeliveryGroupSummaryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

