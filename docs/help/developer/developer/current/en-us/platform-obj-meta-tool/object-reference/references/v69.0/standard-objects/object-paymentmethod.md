---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a94b4ead1b671404d229944cda309ed35a10f4c55c31d3cdc5fba47b3f6e1eb9
title: PaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70811ba26ff4621ae926cd2020b1a7065efe74dc570a41e30f000bc2327f10d2
products:
  - Salesforce Platform
---

# PaymentMethod

Represents the method that a buyer uses to compensate the seller of a good or service. Common payment methods include cash, checks, credit or debit cards, money orders, bank transfers, and online payment services.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access Salesforce Payments objects with the API, your org must have one or more of these licenses: Salesforce Payments, Salesforce Order Management, B2B Commerce, or D2C Commerce. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The account entity linked to this payment method.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Comments

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Users can add comments to provide additional details about a record. Maximum of 1000 characters.

### CompanyName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Company name for this payment method. Part of the payment method’s address.

### ImplementorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Shows the type of payment method.

### IsAutoPayEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 55.0
- **Description:** Indicates whether the payment method can be used for recurring payments (True) or not (False). The default value is False.

This field is available in API v55.0 and later. For orgs that upgraded from v54.0, you must add this field to the Payment Method page layout in the UI. It isn't automatically added.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** A unique number assigned to the payment method. Numbers start at 1000 and are read only, but administrators can change the format.

### NickName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** User-defined nickname for this payment method.

### PaymentMethodAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Full address related to the alternative payment method. For more information about address fields, see Address Compound Fields.

### PaymentMethodCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Payment method address details.

### PaymentMethodCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Payment method address details.

### PaymentMethodDetails

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Optional information about the payment method type.

### PaymentMethodGeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Accuracy level of the geocode for the payment method address. An accuracy level contains information about the location of a latitude and longitude. For more information about geolocation fields, see Geolocation Compound Field.
- **Possible values:**
  - **Address** — Address
  - **NearAddress** — Near Address
  - **Block** — Block
  - **Street** — Street
  - **ExtendedZip** — Extended Zip
  - **Zip** — Zip
  - **Neighborhood** — Neighborhood
  - **City** — City
  - **County** — County
  - **State** — State
  - **Unknown** — Unknown

### PaymentMethodLatitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Latitude of the payment method address. Used with the PaymentMethodLongitude to specify the precise geolocation of the address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### PaymentMethodLongitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Longitude of the payment method address. Used with the PaymentMethodLatitude to specify the precise geolocation of the address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### PaymentMethodPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Part of the address for this payment method.

### PaymentMethodState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Payment method address details.

### PaymentMethodStreet

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Payment method address details.

### PaymentMethodSubType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** More information about the payment method. For example, if the PaymentMethodType is Visa, this field can be a digital wallet.

### PaymentMethodType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 57.0
- **Description:** The payment method used for the transaction, such as Visa, Mastercard, EPS, SepaDebit, UnionPay, and Klarna. Method types can also be direct debit payments like ACH, Becs, and BACS.

### SavedPaymentMethodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The ID of the saved payment method record.
- **Relationship name:** SavedPaymentMethod
- **Relationship type:** relationship
- **Refers to:** [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The state of the payment method.
- **Possible values:**
  - **Active** — Active — The Payments platform can use the payment method to make payments.
  - **InActive** — Inactive — The Payments platform currently can’t use the payment method to make payments. Admins can change this value to Active when needed.
  - **Canceled** — Canceled — The Payments platform can no longer use the payment method to make payments.

