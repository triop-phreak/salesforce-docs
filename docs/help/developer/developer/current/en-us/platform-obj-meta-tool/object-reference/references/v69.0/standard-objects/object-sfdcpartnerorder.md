---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4aa669d390939e96fb3f624233067d3acb6afb267a812f29db74c4d4e9786703
title: SfdcPartnerOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnerorder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1264b7fb0290b79796a956e66855e8921baaaafda8d97c48114edf18d905d73e
products:
  - Salesforce Platform
---
# SfdcPartnerOrder

Represents the order record generated after a customer accepts an offer and initiates a purchase. Orders are viewable from the Go-To-Market App in the Partner Business Org (PBO).

## Version

Introduced in API version 65.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### AcceptedDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date the offer is accepted, which triggers order creation.

### BillingFrequency

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The frequency with which the customer is billed for their purchases.
- **Possible values:**
  - **1** — 1
  - **3** — 3
  - **6** — 6
  - **12** — 12

### BillingType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ContractTerm

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The duration of the contract between the customer and the partner in months. The fixed value is 12.

### CustBillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The billing address of the customer.

### CustBillingCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The billing city of the customer.

### CustBillingCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The billing country of the customer.

### CustBillingCountryCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CustBillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Accuracy level of geocoded billing address.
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

### CustBillingLatitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The latitude geo-coordinate for customer billing address.

### CustBillingLongitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The longitude geo-coordinate for customer billing address .

### CustBillingPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The postal/zip code of the customer billing address.

### CustBillingState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The state of the customer billing address.

### CustBillingStateCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CustBillingStreet

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The billing street of the customer.

### CustShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Compound field for the customer shipping address.

### CustShippingCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The shipping city of the customer.

### CustShippingCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The shipping country of the customer.

### CustShippingCountryCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CustShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Accuracy level of the geocoded shipping address.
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

### CustShippingLatitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The latitude geo-coordinate for customer shipping address.

### CustShippingLongitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The longitude geo-coordinate for customer shipping address.

### CustShippingPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The postal/zip code of the shipping address.

### CustShippingState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The state of the customer shipping address.

### CustShippingStateCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CustShippingStreet

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The street of the customer shipping address.

### CustomerAccountNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CustomerBillingEmailAddress

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The default email address of the customer who receives billing details, used to seed new offers. This is typically someone in the accounting department.

### CustomerBusinessUnitPdmUuid

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### CustomerName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Derived field. Returns the company name, which is stored in the `Name` field from the related SfdcCustomerForPartner record.

### CustomerPaymentTerms

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The terms of payment for the customer. Indicates that the customer has 30 days from the invoice date to pay for services. Provides invoice due date.

The default value is `NET 30`.
- **Possible values:**
  - **NET 30** — NET 30 (default)
- **Default value:** NET 30

### CustomerPurchaseOrderNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The purchase order number that is internal to customer's organization and provided during private offer process. This value is added to the customer invoice.

### LicenseProvisionedStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the license provisioning process, indicating whether a license has been provisioned.

The default value is `New`.
- **Possible values:**
  - **Error** — Error
  - **Expired** — Expired
  - **New** — New (default)
  - **Pending** — Pending
  - **Provisioned** — Provisioned
- **Default value:** New

### MgmtPartnerOrderError

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### MgmtPartnerOrderStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### MgmtSubmissionError

- **Type:** string
- **Properties:** Filter, Nillable, Sort

### MgmtSubmissionLastModified

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### MgmtSubmissionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the order.

### OfferAcceptedBy

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The first and last name of the user who accepted the offer.

### OrderNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** The unique ID associated with the order.

### OrderPrebillDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the number of days, before the service date, that an invoice is sent to a customer. Harcoded value is 1.

### OrderType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of order, which indicates whether an order is net new or an addition to a previous order.

The default value is `Initial`.
- **Possible values:**
  - **Add-On** — Add-On
  - **Initial** — Initial (default)
- **Default value:** Initial

### OriginatingOfferId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the partner offer that was accepted to originate this order.

This field is a relationship field.
- **Relationship name:** OriginatingOffer
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerOffer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartneroffer.html)

### ParentOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The associated initial order. Contains a value for non-initial order types, like add-on and reduction.

This field is a relationship field.
- **Relationship name:** ParentOrder
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerorder.html)

### PartnerOrderStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the order.
- **Possible values:**
  - **Activated** — Activated
  - **Error** — Error
  - **Expired** — Expired
  - **New** — New
  - **Processing** — Processing

### PartnerOrderUniqueName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### PartnerPurchaseOrderNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents the purchase order number provided during the private offer creation process. This value is available to Salesforce and can be used by the partner to reconcile transactions, but isn't shared with the customer.

### PaymentMethod

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The possible payment methods available to the customer.

The default value is `ACH`.
- **Possible values:**
  - **ACH** — ACH (default)
- **Default value:** ACH

### SellerAccountNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### SentByUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who sent the partner order.

This field is a relationship field.
- **Relationship name:** SentByUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ServiceEndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Derived field. The date when the contract terms end. Service end date is calculated as `ServiceStartDate` + `ContractTerm` in months.

### ServiceStartDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date and time when the order is activated, if it is converted from an offer.

### ServiceTerm

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Period between Service Start date and Service End date.

### SfRevenueOwner

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### SfdcCustomerForPartnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The customer associated with the order.

This field is a relationship field.
- **Relationship name:** SfdcCustomerForPartner
- **Relationship type:** relationship
- **Refers to:** [SfdcCustomerForPartner](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdccustomerforpartner.html)

### SfdcPartnerTermSetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Partner term set associated with the offer.

This field is a relationship field.
- **Relationship name:** SfdcPartnerTermSet
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerTermSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertermset.html)

### SubTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Derived field. Formula summing all offer item line item totals and the contract term. Excludes taxes.

### TermsAndConditions

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The terms and conditions set forth by the partner.

### TotalProducts

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Derived field. The number of individual products in the order.

This field is a calculated field.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerOrderHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

