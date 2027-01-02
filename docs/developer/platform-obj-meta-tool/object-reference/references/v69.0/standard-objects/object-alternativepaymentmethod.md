---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd110aaedb30c8a66e3850ad5951c2c68edcc5a9ea0cd6555d3edf796f34f19d
title: AlternativePaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-alternativepaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b3c1774f658ae9e6973faa6da0e8573cbc23b79e6bc86ba99cf6f28e101a0a3
products:
  - Salesforce Platform
---

# AlternativePaymentMethod

Represents a payment method that isn’t cash, a debit card, or a credit card. This object defines methods that aren’t defined by the [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.md) or [DigitalWallet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalwallet.md) objects. Examples of alternative payment methods include CashOnDeliver, Klarna, and Direct Debit. `AlternativePaymentMethod` functions the same as any other type of payment method for processing transactions through a payment gateway.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects with the API, your org must have one or more of these licenses: Salesforce Payments, Salesforce Order Management, B2B Commerce, or D2C Commerce. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The account for the alternative payment method.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AlternativePaymentMethodNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Salesforce ID number for the alternative payment method.

### AuditEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The email address of the payment owner where audit information about payments is sent.

### BankAccountHolderType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Determines if the bank account is held by a business or an individual.
- **Possible values:**
  - **Business** — Business
  - **Individual** — Individual

### BankAccountType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Type of bank account such as a checking or savings account.

### BillingFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The first name of the payment method owner, based on their billing address details.

### BillingLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The last name of the payment method owner, based on their billing address details.

### BillingName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The first and last name of the payment method owner, based on their billing address details.

### Comments

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Users can add comments to provide additional details about a record. Maximum of 1000 characters.

### CompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Company name for this payment method. Part of the payment method’s address.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Email address of the payment method holder.

### GatewayToken

- **Type:** encryptedstring
- **Properties:** Create, Nillable, Update
- **Description:** Tokenized form of the alternative payment method, returned by the gateway. Stored as encrypted text.

### GatewayTokenDetails

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A unique tokenized ID generated by the payment gateway when this payment method first interacts with the gateway. Used to identify the payment method during future transactions.

### IpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** IP address for the payment method owner.

### IsAutoPayEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates whether the payment method can be used for recurring payments (True) or not (False). The default value is False.

This field is available in API v55.0 and later. For orgs that upgraded from v54.0, you must add this field to the Alternative Payment Method page layout in the UI. It isn't automatically added.
- **Default value:** false

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, it's possible the user only accessed this record or list view (LastReferencedDate) but not viewed it.

### MacAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Mac Address of the payment method holder.

### NickName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** User-defined nickname for this payment method.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The user who owns the alternative payment method.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** Group, User

### PaymentGatewayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the payment gateway entity used to handle transactions from this payment method.

This field is a relationship field.
- **Relationship name:** PaymentGateway
- **Relationship type:** relationship
- **Refers to:** [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html)

### PaymentMethodAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Full address associated with the alternative payment method. For more information about address fields, see Address Compound Fields.

### PaymentMethodCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Payment method address details.

### PaymentMethodCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Payment method address details.

### PaymentMethodDetails

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Optional information about the payment method type.

### PaymentMethodGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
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
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Latitude of the payment method address. Used with the PaymentMethodLongitude to specify the precise geolocation of the address. For details about geolocation compound fields, see Compound Field Considerations and Limitations.

### PaymentMethodLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Longitude of the payment method address. Used with the PaymentMethodLatitude to specify the precise geolocation of the address. For details about geolocation compound fields, see Compound Field Considerations and Limitations.

### PaymentMethodPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the address for this payment method.

### PaymentMethodState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the address for this payment method.

### PaymentMethodStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the address for this payment method.

### PaymentMethodSubType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** More information about the payment method. For example, if the PaymentMethodType is Visa, this field can be a digital wallet.

### PaymentMethodType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Payment method used for the transaction, such as Visa, Mastercard, EPS, SepaDebit, and Klarna.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Phone number of the payment method's owner.

### ProcessingMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates whether the payment method was created in Salesforce or externally. Required.
- **Possible values:**
  - **Salesforce** — Salesforce
  - **External** — External

### SavedPaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the saved payment method record.
- **Relationship name:** SavedPaymentMethod
- **Relationship type:** relationship
- **Refers to:** [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### StandardEntryClassCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** A three-letter code that indicates how a customer or a business initiated and authorized an ACH payment.
- **Possible values:**
  - **WEB** — Internet Initiated — Internet or mobile-initiated entry
  - **CCD** — Corporate Credit — Corporate credit or debit entry
  - **PPD** — Prearranged Payment and Deposit — Pre-arranged payment and deposit entry
  - **TEL** — Telephone-Initiated Entry

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The state of the payment method. Required.
- **Possible values:**
  - **Active** — Active — The Payments platform can use the alternative payment method to make payments. Active alternative payment methods can't be deleted.
  - **InActive** — Inactive — The Payment platform currently can't use the payment method to make payments. Admins can change this value to `Active` or `Canceled` when needed.
  - **Canceled** — Canceled — The Payments platform can no longer use the payment method to make payments. A value of `Canceled` can't be changed back to `Active` or `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AlternativePaymentMethodShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

- [AlternativePaymentMethodOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

