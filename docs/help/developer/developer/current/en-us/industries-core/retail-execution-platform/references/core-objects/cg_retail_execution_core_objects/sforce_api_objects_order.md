---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b072c0aecac02c00df7513bc6146ad7ec5a6a0a6946c486dfc8419d709cbf5a
title: Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_order.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b48758e9d164bcdf139510819fbe0881e918fc3b052c77123079304a4baf1ac
products:
  - Consumer Goods
---
# Order

Represents an order associated with a contract or an account.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Required. ID of the Account associated with this order. Only updated when the order’s StatusCode value is Draft . This field is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### ActivatedById

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** ID of the user who activated this order. This field is a relationship field.

**Relationship Name:** ActivatedBy

**Relationship Type:** Lookup

**Refers To:** User

### ActivatedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort, Update

**Description:** Date and time when the order was activated.

### BillRecipientAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** BillRecipientAccount

**Relationship Type:** Lookup

**Refers To:** Account

### BillingAddress

**Type:** address

**Properties:** Filter, Nillable

**Description:** This is a compound field. The individual components are available as BillingStreet, BillingCity, BillingState, BillingPostalCode, BillingCountry, BillingLatitude, BillingLongitude, and BillingGeocodeAccuracy.

### BillingCity

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** City for the billing address for this order. The maximum size is 40 characters.

### BillingCountry

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Country for the billing address for this order. The maximum size is 80 characters.

### BillingGeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode of the address.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### BillingLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with BillingLongitude to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### BillingLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with BillingLatitude to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### BillingPostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Postal code for the billing address for this order. The maximum size is 20 characters.

### BillingState

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** State for the billing address for this order. The maximum size is 80 characters.

### BillingStreet

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street address for the billing address.

### CompanyAuthorizedById

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the user who authorized the account associated with the order. This field is a relationship field.

**Relationship Name:** CompanyAuthorizedBy

**Relationship Type:** Lookup

**Refers To:** User

### ContractId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the contract associated with this order. Only updated when the order’s StatusCode value is Draft . This field is a relationship field.

**Relationship Name:** Contract

**Relationship Type:** Lookup

**Refers To:** Contract

### CustomerAuthorizedById

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the contact who authorized the order. This field is a relationship field.

**Relationship Name:** CustomerAuthorizedBy

**Relationship Type:** Lookup

**Refers To:** Contact

### DeliveryDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Stores the delivery date based on the delivery date calculation. By default, it is set to next day.

### DeliveryRecipientAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** DeliveryRecipientAccount

**Relationship Type:** Lookup

**Refers To:** Account

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Description of the order.

### DocReleaseTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The release date and time of the sales document.

### DocumentTransactionType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies how to handle a sales document.

Possible values are:

-   `CashInvoice`
-   `CashOrder`
-   `CreditInvoice`
-   `CreditMemo`
-   `CreditOrder`
-   `InvoiceCashInvoice`
-   `InvoiceCreditInvoice`
-   `NonValuatedDeliveryNote`
-   `NoPayment`
-   `NoPaymentOrder`
-   `ValuatedDeliveryNote`
-   `VanSalesCashInvoice`
-   `VanSalesNoPaymentInvoice`

### DocumentType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of the order document in order to distinguish between Direct Store Delivery (DSD) and non-DSD order entries.

Possible values are:

-   `CashCheckIn`
-   `CashCheckOut`
-   `Delivery`
-   `Invoice`
-   `OrderEntry`
-   `ProductCheckIn`
-   `ProductCheckOut`
-   `TruckAudit`

### EffectiveDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Date at which the order becomes effective. Label is Order Start Date .

### EffectivePricingDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Enables tracking of the date when pricing was decided. By default, it is set to the current day.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date at which the order ends. Label is Order End Date .

### FulfillmentAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** FulfillmentAccount

**Relationship Type:** Lookup

**Refers To:** Account

### InvoiceIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unique invoice identifier.

### IsDistributionRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the orders are relevant for distribution or not.

### IsLargeDeal

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

### IsReductionOrder

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Read only. Determines whether an order is a reduction order. Label is Reduction Order .

### IsReleasedOnMobile

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the order is released on mobile or not.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view. If this value is null, it’s possible that the user only accessed this record or list view ( LastReferencedDate ), but not viewed it.

### OrderNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Order number assigned to this order (not the unique, system-generated ID assigned during creation). The maximum size is 30 characters.

### OrderReferenceNumber

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** Order reference number assigned to this order. The maximum size is 80 characters.

### OrderSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** OrderSpec

**Relationship Type:** Lookup

**Refers To:** OrderSpec

### OriginalOrderId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort

**Description:** Optional. ID of the original order that a reduction order is reducing, if the reduction order is reducing a single order. Label is Original Order . Editable only if isReductionOrder is true . If the reduction order is reducing more than one order, leave blank. This field is a relationship field.

**Relationship Name:** OriginalOrder

**Relationship Type:** Lookup

**Refers To:** Order

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. ID of the user or queue that owns this order. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PayerAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** PayerAccount

**Relationship Type:** Lookup

**Refers To:** Account

### Pricebook2Id

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update

**Description:** Required. ID of the price book associated with this order. This field is a relationship field.

**Relationship Name:** Pricebook2

**Relationship Type:** Lookup

**Refers To:** Pricebook2

### ShippingAddress

**Type:** address

**Properties:** Filter, Nillable

**Description:** Shipping address for the order.

This is a compound field. The individual components are available as ShippingStreet, ShippingCity, ShippingState, ShippingPostalCode, ShippingCountry, ShippingLatitude, ShippingLongitude, and ShippingGeocodeAccuracy.

### ShippingCity

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** City of the shipping address. The maximum size is 40 characters.

### ShippingCountry

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Country of the shipping address. The maximum size is 80 characters.

### ShippingGeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode of the shipping address.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### ShippingLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with ShippingLongitude to specify the precise geolocation of a shipping address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### ShippingLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with ShippingLatitude to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### ShippingPostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Postal code of the shipping address. The maximum size is 20 characters.

### ShippingState

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** State of the shipping address. The maximum size is 80 characters.

### ShippingStreet

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street address of the shipping address. Maximum of 255 characters.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Picklist of values that indicate order status. Each value is associated with one of the status categories defined in StatusCode. For example, the status picklist might contain Draft , Ready for Review , and Ready for Activation values with a StatusCode of Draft .

Possible values are:

-   `Activated`
-   `Draft`

### StatusCode

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort, Update

**Description:** The status category for the order. Label is Status Category . Valid values are: Draft Activated Superseded —This value is applicable only to Revenue Cloud Advanced users and is available in API version 64.0 and later. To use supplemental orders, also known as in-flight amendments, create a status that’s associated with the Superseded status code. .

Possible values are:

-   `Activated`
-   `Canceled`
-   `Draft`
-   `Expired`
-   `Superseded`

### TotalAmount

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Sort, Update

**Description:** The net total amount for the order products associated with this order. This field is available in API v48.0 and later.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** To show more information about your order, you can add custom values to the Type picklist. By default, the Type field doesn't perform any actions or show any values.

### VisitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** Visit

**Relationship Type:** Lookup

**Refers To:** Visit

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[OrderHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[OrderOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[OrderShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
