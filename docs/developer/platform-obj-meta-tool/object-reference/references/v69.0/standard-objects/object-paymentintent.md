---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 151d08bb99bf2e7d9d64d5031345e26e283c8a1a8c3e92b8bcf8e61c100ff69a
title: PaymentIntent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentintent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentintent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c39a10154096904e08cd0ac0532e2706870951df2085743db6156ff61a6537f
products:
  - Salesforce Platform
---
# PaymentIntent

Represents data temporarily stored during a transaction’s lifecycle that can identify the buyer, the merchant, and the amount the buyer is sending to the merchant. Data such as timestamp and amount returned can also be stored in PaymentIntent.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license with the Payments permission enabled for your org. Salesforce Payments entities are available only in Lightning Experience.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The account record of the buyer.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AmountCapturable

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Payment amount that a merchant can collect after the fulfillment of an order.

### AmountRefundable

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of the payment that the merchant can refund.

### AuthorizationReversalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount canceled before completing the transfer of funds from buyer to merchant.

### AuthorizedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount authorized by the payer’s bank.

### BillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 62.0
- **Description:** The billing address of the account holder. This field is the compound form of the billing address. Read-only. For details on compound address fields, see Address Compound Fields.

### BillingCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. The maximum size is 40 characters.

### BillingCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. The maximum size is 80 characters.

### BillingCountryCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the billing address.

### BillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the billing address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### BillingLatitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Used with `BillingLongitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### BillingLongitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Used with `BillingLatitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

### BillingPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. Maximum size is 20 characters.

### BillingState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. Maximum size is 80 characters.

### BillingStateCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update

### BillingStreet

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address.

### CapturedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount that a merchant secured from a buyer.

### ContextData

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 62.0
- **Description:** Additional metadata or information about a payment, such as the source of the payment, user data, or any other relevant information that can help in processing or tracking the payment.

### DisputeEvidenceDueDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Date by which the merchant must submit information related to the dispute.

### DisputeFee

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The amount that the credit card company charges the merchant for each disputed payment. The fee is also known as a chargeback fee.

### DisputeStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** The state of the disputed transaction.
- **Possible values:**
  - **Closed** — Closed — The dispute inquiry is closed.
  - **Created** — Created — The payment gateway opens a payment dispute.
  - **Lost** — Lost — The bank ruled in the account owner’s favor and refunded the charge. The refund is permanent and the dispute fee isn’t returned.
  - **Won** — Won — The bank ruled in the merchant's favor. The issuing bank returns the debited chargeback amount to the payment gateway, who passes this amount back to the merchant.

### DisputedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The amount the customer is challenging.

### EntryMode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Indicates how the payment information was provided.
- **Possible values:**
  - **Flow** — Flow — Salesforce flow that initiated the payment.
  - **Merchant** — Merchant — The credit card isn’t available so the merchant entered the payment information via the phone or an email.
  - **Payer_Online** — Payer_Online — The payer entered their payment information online.
  - **Place_Order_V2** — Place_Order_V2 — The payment was initiated from the Place Order V2 Orchestration.
  - **TapToPay** — TapToPay — The card was available and the payer tapped that card or device on the payment terminal.

### Guid

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** Unique ID of the payment sent to Stripe or PayPal. This ID links the Payments Merchant Account record with the payment at the payment provider.

### IncurrenceStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0
- **Description:** Status of an orphaned payment. An orphaned payment occurs when a payment transaction is complete, but the workflow is disrupted, and the payment isn't recorded in the consuming flow. An unexpected error can cause an orphaned payment. For example, a payment is accepted at checkout, but the order doesn't get placed because of a network issue.

If there isn't a value for this field, it means that the consumer doesn't rely on it to track orphaned payments.
- **Possible values:**
  - **Canceled** — Canceled — The workflow was disrupted and the payment was canceled or refunded.
  - **Claimed** — Claimed — The payment was recorded and the workflow was completed.
  - **Pending** — Pending — The consuming workflow hasn't recorded the payment yet.

### IntentAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total amount that a merchant expects to receive from a buyer.

### IsCaptureComplete

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Verification whether the funds for a given payment are paid.

The default value is `false`.
- **Default value:** false

### IsEvidenceSubmitted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** Status of the requested information that the merchant provides to the bank about the dispute.

The default value is `false`.
- **Default value:** false

### LegalEntityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### MerchantAccountId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required field. The merchant account record associated with a payment intent record.

This field is a relationship field.
- **Relationship name:** MerchantAccount
- **Relationship type:** relationship
- **Refers to:** [MerchantAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html)

### PaymentGatewayId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The payment gateway record that processed the payment.
- **Relationship name:** PaymentGateway
- **Relationship type:** relationship
- **Refers to:** [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html)

### PaymentGroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Payment groups organize all the payment transactions that have been made against a record such as an account or contract.

This is a relationship field.
- **Relationship name:** PaymentGroup
- **Relationship type:** relationship
- **Refers to:** [PaymentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgroup.html)

### PaymentInitiationSourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The payment initiation source record associated with the payment. The record identifies the originating application and object of the payment..lo
- **Relationship name:** PaymentInitiationSource
- **Relationship type:** relationship
- **Refers to:** [PaymentInitiationSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentinitiationsource.html)

### PaymentIntentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Autogenerated number assigned to the payment record, for example `PI-000000001`.

### PaymentLinkGmvDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Date the payment is captured from a payment link transaction. The total amount paid is expressed as the Gross Merchandise Value (GMV).

### PaymentLinkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The payment link record.

This field is a relationship field.
- **Relationship name:** PaymentLink
- **Relationship type:** relationship
- **Refers to:** [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html)

### PaymentMethodDetails

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** Additional information about the payment method type such as the four last digits of a card number.

### PaymentMethodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The payment method record, indicating a card payment method, digital wallet, or alternative payment method.

This field is a polymorphic relationship field.
- **Relationship name:** PaymentMethod
- **Relationship type:** polymorphic
- **Refers to:** [AlternativePaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html), [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [DigitalWallet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalwallet.html), [PaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentmethod.html)

### PaymentMethodSubType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** A payment method that exists as a subtype of a payment method type. For example, Visa, Mastercard, and American Express exist as subtypes of payment method types such as Apple Pay and Google Pay.

### PaymentMethodType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Payment method used for the transaction.

### ProviderReference

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A payment record at the payment gateway that identifies the payment provider.

### RefundedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total or partial amount refunded to the buyer due to product return, merchant’s lack of inventory, or shipping and delivering problems.

### ShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 62.0
- **Description:** Delivery address for the purchase. The compound form of the shipping address. Read-only. See Address Compound Fields for details on compound address fields.

### ShippingCity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. City maximum size is 40 characters.

### ShippingCountry

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. Country maximum size is 80 characters.

### ShippingCountryCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the shipping address.

### ShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the shipping address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### ShippingLatitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Used with `ShippingLongitude` to specify the precise geolocation of a shipping address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### ShippingLongitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Used with `ShippingLatitude` to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### ShippingPostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. The maximum size of the postal code is 20 characters.

### ShippingState

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. State maximum size is 80 characters.

### ShippingStateCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update

### ShippingStreet

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. Maximum of 255 characters.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the payment record.
- **Possible values:**
  - **Authorized** — Authorized
  - **Canceled** — Canceled
  - **Created** — Created
  - **Expired** — Expired
  - **Failed** — Failed
  - **PartiallyCaptured** — PartiallyCaptured
  - **PartiallyRefunded** — PartiallyRefunded
  - **Pending** — Pending
  - **Refunded** — Refunded
  - **Succeeded** — Succeeded

### SubmittedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The submitted by record, which identifies who processes the payment on the customer's behalf. The customer provides the authorization to submit the payment over the phone or through the mail.

This field is a relationship field.
- **Relationship name:** SubmittedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentIntentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

