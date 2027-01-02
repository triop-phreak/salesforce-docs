---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b3b033138f8d5b0ba697900ee05b71d936cf6688f3d6b0421621d3f30832eb
title: SavedPaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-savedpaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d11cddb30b9ecc0e14c8aead58392e1a426dcf95af22e1b4d58ab8206e2d3c3
products:
  - Salesforce Platform
---
# SavedPaymentMethod

Represents a payment method saved by an authenticated customer.

## Version

Introduced in API version 58.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- To access Salesforce Payments objects with the API, your org must have one or more of these licenses: Salesforce Payments, Salesforce Order Management, B2B Commerce, or D2C Commerce. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### AccountHolderEmail

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Email address of the payment method holder.

### AccountHolderName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Full name of the payment method holder.

### AsyncGatewayRefNumber

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The payment transaction ID created by the payment gateway for asynchronous payments.

- For Adyen, use the pspReference.
- For Stripe, use the fingerprint value.

### BankAccountHolderType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Determines whether the bank account is held by a business or an individual.
- **Possible values:**
  - **Business** — Business
  - **Individual** — Individual

### BankAccountType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** Characterizes the bank account, such as a checking or savings account.

### BankCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Code that represents the bank who issued the payment method.

### BankName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Name of the bank that issued the payment method.

### BillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 62.0
- **Description:** The billing address of the account holder of the payment method. This is the compound form of the billing address. Read-only. For details on compound address fields, see Address Compound Fields.

### BillingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Details for the billing address. Maximum size is 40 characters.

### BillingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Details for the billing address. Maximum size is 80 characters.

### BillingCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort

### BillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Accuracy level of the geocode for the billing address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### BillingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Used with `BillingLongitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### BillingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Used with `BillingLatitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

### BillingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Details for the billing address. Maximum size is 20 characters.

### BillingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Details for the billing address. Maximum size is 80 characters.

### BillingStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort

### BillingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Details for the billing address.

### Checksum

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0

### ExpiryMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Month the payment method expires.

### ExpiryYear

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Year the payment method expires.

### ExtendedPaymentMethodType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** Other saved payment methods used for the transaction. This field is required when the value of the `Type` field is `extd_altrn_payment_method_type` or `extd_wallet`.

### GatewayReference

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Description:** A reference to the saved payment owner at the payment gateway. For example, a Stripe customer ID.

### GatewayToken

- **Type:** encryptedstring
- **Properties:** Create, Nillable
- **Description:** Unencrypted unique token ID generated by the payment gateway to represent the card payment method during transactions. `GatewayToken` is for use with APIs earlier than version 52.0. For version 53.0 and latter, use the GatewayTokenEncrypted field. To secure the token, use the `GatewayTokenEncrypted` field.

An error message appears if you try to record a `GatewayToken` for a card payment method that already has a `GatewayToken` or `GatewayTokenEncrypted` value.

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Customer’s default payment method.

The default value is `false`.
- **Default value:** false

### IsMerchantCreated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** Indicates whether the merchant saved the payment method on behalf of the payer. The Payer must provide consent to the merchant to save this information.

The default value is `false`.
- **Default value:** false

### IsSharedWithinSameAccount

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 64.0
- **Description:** Indicates whether the saved payment method is visible to all contacts in an account (`true`) or only to the contact who created it (`false`). The default value is `false`.
- **Default value:** false

### Issuer

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Financial institution issuing the payment method.

### Last4

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Last four digits of the payment method account number.

### MerchantAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Identifies the Salesforce Payments Merchant Account.

This field is a relationship field.
- **Relationship name:** MerchantAccount
- **Relationship type:** relationship
- **Refers to:** [MerchantAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** Name of the saved payment method.

### Network

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Saved payment method card network, for example Visa or Union Pay.

### NickName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** Additional name or label to easily identify the payment method.

### PaymentGatewayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The payment gateway that is used to create a gateway token. For transactions with a saved payment method in Salesforce, this field stores the payment gateway ID used in the transaction. This field is a relationship field.

This field is a relationship field.
- **Relationship name:** PaymentGateway
- **Relationship type:** relationship
- **Refers to:** [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html)

### PaymentMethodSubType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** A payment method that exists as a subtype of a payment method type. For example, Visa, Mastercard, and American Express exist as subtypes of the Card payment method.

### ProcessingMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0
- **Description:** Indicates whether the payment was made outside of the Salesforce platform.
- **Possible values:**
  - **External** — External
  - **Salesforce** — Salesforce

### ReferenceOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Account or Contact record that owns the payment method.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceOwner
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### StandardEntryClassCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** A three-letter code that indicates how a customer or a business initiated and authorized an ACH payment.
- **Possible values:**
  - **CCD** — CCD — Corporate credit or debit entry
  - **PPD** — PPD — Prearranged payment or deposit entry
  - **TEL** — TEL — Telephone-initiated entry
  - **WEB** — WEB — Internet or mobile-initiated entry

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Status of the saved payment method.
- **Possible values:**
  - **Active** — Active
  - **AwaitingPayment** — AwaitingPayment
  - **Errored** — Errored — Failed
  - **Expired** — Expired

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Type of saved payment method.
- **Possible values:**
  - **au_becs_debit** — au_becs_debit
  - **bacs_debit** — bacs_debit
  - **bancontact** — bancontact
  - **card** — card
  - **extd_apm_type** — extd_apm_type
  - **extd_wallet** — extd_wallet
  - **ideal** — ideal
  - **sepa_debit** — sepa_debit
  - **us_bank_account** — us_bank_account — ACH Direct Debit

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Indicates if the payment method is used on or off session.
- **Possible values:**
  - **OffSession** — OffSession
  - **OnSession** — OnSession
  - **RestrictedOffSession** — RestrictedOffSession

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SavedPaymentMethodChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [SavedPaymentMethodFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SavedPaymentMethodHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SavedPaymentMethodOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SavedPaymentMethodShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

