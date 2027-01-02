---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5591c994f7183b0ed2eb66acc7ed433beb65c1c453f870e247c4c206187f510
title: CardPaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cardpaymentmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93b8b253f7d1c29a4208121c320e9a8ee66f1c03f38bc88c70749a35754355a7
products:
  - Salesforce Platform
---

# CardPaymentMethod

Represents a credit card or debit card payment method, which implements the PaymentMethod object.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access Salesforce Payments objects with the API, your org must have one or more of these licenses: Salesforce Payments, Salesforce Order Management, B2B Commerce, or D2C Commerce. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Customer account for the payment method.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AuditEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Email address of the card owner where audit information about payments gets sent.

This field is available in API v49.0 and later. It doesn’t appear in the UI by default for orgs that upgraded from v48.0. Users must add it to the CardPaymentMethod page layout on their own.

### AutoCardType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Card network type, derived from the card number.

### CardBin

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** First six digits of the card number.

### CardCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Defines whether the card is a credit card or debit card.
- **Possible values:**
  - **CreditCard** — Credit Card
  - **DebitCard** — Debit Card

### CardHolderFirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** First name of the cardholder.

### CardHolderLastName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Last name of the cardholder.

### CardHolderName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Full name of the cardholder.

### CardLastFour

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Last four digits of the credit card or debit card.

### CardPaymentMethodNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-defined unique ID for the card payment method.

### CardType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Identifies the credit card type.
- **Possible values:**
  - **Visa** — Visa
  - **Master Card** — Master Card
  - **American Express** — American Express
  - **Diners Club** — Diners Club
  - **JCB** — JCB
  - **Maestro** — Maestro
  - **Discover** — Discover
  - **UnionPay** — UnionPay

### CardTypeCategory

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Further identifies the credit card. Used for internal reference.
- **Possible values:**
  - **Visa** — Visa
  - **MasterCard** — Master Card
  - **AmericanExpress** — American Express
  - **Jcb** — JCB
  - **DinersClub** — Diners Club
  - **Maestro** — Maestro
  - **Discover** — Discover
  - **UnionPay** — UnionPay

### Comments

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Payment admin can add comments to provide additional details about a record. Maximum of 1000 characters.

### CompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Company of the cardholder.

### DisplayCardNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Masked digits for the full credit card number except the last four digits.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Email address of the payer.

### ExpiryMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The card’s expiration month.

### ExpiryYear

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The card’s expiration year.

### GatewayDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The date that the payment gateway logs a card activity.

### GatewayResultCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The result of the card payment method’s interaction with the payment gateway during a transaction request.

### GatewayResultCodeDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Additional information about the gateway result code. Descriptions vary between payment gateway providers.

### GatewayToken

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unencrypted unique token ID generated by the payment gateway to represent the card payment method during transactions. `GatewayToken` is for use with APIs earlier than version 52.0. For version 53.0 and latter, use the GatewayTokenEncrypted field. To secure the token, use the `GatewayTokenEncrypted` field.

An error message appears if you try to record a `GatewayToken` for a card payment method that already has a `GatewayToken` or `GatewayTokenEncrypted` value.

### GatewayTokenDetails

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Additional information about the gateway token.

### GatewayTokenEncrypted

- **Type:** encryptedstring
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 52.0
- **Description:** Encrypted unique token ID generated by the payment gateway to represent the card payment method during transactions. Encrypted using Salesforce Classic Encryption.

### InputCardNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Used by a payer to enter a credit card number when storing an external-type card payment method. After entry, the credit card number isn’t saved, so the `InputCardNumber` value always appears blank. The credit card number appears as a masked value in `DisplayCardNumber`, which shows only the last four digits.

### IpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** IP address of the card payment method holder. It doesn’t appear in the UI by default for Salesforce orgs that upgraded from version 48.0. Users must add it to the CardPaymentMethod page layout on their own.

### IsAutoPayEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates whether the payment method can be used for recurring payments (`True`) or not (`False`). For orgs that upgraded from version 54.0, you must add this field to the Card Payment Method page layout in the UI. It isn't automatically added.
- **Default value:** false

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record or list view related to this record, but didn’t access it directly.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this record. If this value is null, it's possible the user referenced this record but didn’t view it directly.

### MacAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** MAC address of the card payment method holder. It doesn’t appear in the UI by default for Salesforce orgs that upgraded from version 48.0. Users must add it to the CardPaymentMethod page layout on their own.

### NickName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Payer-defined nickname for the card payment method.

### PaymentGatewayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The payment gateway used to create a gateway token. For transactions with a saved payment method in Salesforce, this field stores the payment gateway ID used in the transaction.
- **Relationship name:** PaymentGateway
- **Relationship type:** relationship
- **Refers to:** [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html)

### PaymentMethodAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Full address associated with the card payment method.

### PaymentMethodCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** City of the address for the payment method.

### PaymentMethodCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Country of the address for the payment method.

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
- **Description:** Latitude of the payment method address. Used with the PaymentMethodLongitude to specify the precise geolocation of the address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### PaymentMethodLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Latitude of the payment method address. Used with the PaymentMethodLatitude to specify the precise geolocation of the address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### PaymentMethodPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Postal Code of the address for the payment method.

### PaymentMethodState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** State of the address for the payment method.

### PaymentMethodStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street of the address for the payment method.

### PaymentMethodSubType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** A payment method that exists as a subtype of a payment method type. For example, Visa, Mastercard, and American Express exist as subtypes of payment method types such as Apple Pay and Google Pay.

### PaymentMethodType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Payment method used for the transaction.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Phone number of the payer. It doesn’t appear in the UI by default for Salesforce orgs that upgraded from version 48.0. Users must add it to the CardPaymentMethod page layout on their own.

### ProcessingMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 49.0
- **Description:** Defines whether the card payment method is used for transactions made by Salesforce Payments or by an external third-party payment provider. It doesn’t appear in the UI by default for Salesforce orgs that upgraded from version 48.0. Users must add it to the CardPaymentMethod page layout on their own.

You must enter a value for this field.
- **Possible values:**
  - **Salesforce** — Salesforce — Salesforce made and recorded an external call to the payment platform.
  - **External** — External — Transactions happened outside of the Salesforce payments platform.

### SavedPaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the saved payment method record.
- **Relationship name:** SavedPaymentMethod
- **Relationship type:** relationship
- **Refers to:** [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### SfResultCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The results of the card payment method’s interaction with the payment gateway.
- **Possible values:**
  - **Success** — Success
  - **PermanentFail** — Permanent Fail
  - **Decline** — Decline
  - **RequiresReview** — Requires Review
  - **Indeterminate** — Indeterminate
  - **SystemError** — System Error
  - **ValidationError** — Validation Error

### StartMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The month is activated.

### StartYear

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The year the card is activated.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the payment method.
- **Possible values:**
  - **Active** — Active
  - **InActive** — Inactive
  - **Canceled** — Canceled

## Usage

The following fields drop zeroes that appear at the beginning of the field value, and introduce commas for values with four or more digits:

- `CardLastFour`
- `CardBin`
- `ExpiryYear`

For example, a `CardLastFour` entered value of `0004112233445566` would appear as `4,112,233,445,566` on the record.

As a workaround, create a String-type custom formula field with the same label as the field that you want to replace, then hide the original field. Here are some examples for replacing `CardLastFour`, `CardBin`, and `ExpiryYear`.

- **CardLastFour**: `IF(ISBLANK(CardLastFour), NULL,RIGHT("0000" & TEXT(CardLastFour) , 4))`
- **CardBin**: `IF(ISBLANK(CardBin), NULL,RIGHT("000000" & TEXT(CardBin) , 6))`
- **ExpiryYear**: `IF(ISBLANK(ExpiryYear), NULL,TEXT(ExpiryYear)))`

