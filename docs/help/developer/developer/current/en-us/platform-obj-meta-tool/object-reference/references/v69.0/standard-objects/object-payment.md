---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e0fe13d713b9c7d3081dd58c351edc3f096ad23841f1ca3b4130dc7efb585ae
title: Payment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-payment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d854f56e3860e2ce080d1bed388388d5bc15347570be72421e738038f975282
products:
  - Salesforce Platform
---
# Payment

Represents a single event when a shopper makes a payment. For credit cards, this event is a payment capture or payment sale, but it doesn't appear on the shopper's credit card statement.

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
- **Description:** The account of the customer who made the payment.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The amount to be debited or captured.

### Balance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount – the net applied amount.

### CancellationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date that the payment was voided.

### CancellationEffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the cancellation of this payment takes effect.

### CancellationGatewayDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The gateway provides this date following a successful cancellation request.

### CancellationGatewayRefNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** System-provided unique transaction ID from the payment gateway.

### CancellationGatewayResultCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Gateway-specific result code. Must be mapped to a Salesforce-specific result code.

### CancellationSfResultCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A Salesforce result code that can be mapped to one or more gateway result codes. We recommend that the payment gateway adapter layer maps gateway-specific codes to the Salesforce result code.

### ClientContext

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 49.0
- **Description:** Contains caller context for payment APIs. Useful for re-establishing context during an asynchronous payment transaction.

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Users can provide additional details about the payment record. Supports a maximum of 1000 characters.

### CorporateCurrencyCnvAmount

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The corporate currency converted Amount based on the Dated Exchange Rate.

### CorporateCurrencyCvsnDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The date on which the invoiceʼs total amount with tax was converted to the corporate currency.

### CorporateCurrencyCvsnRate

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The exchange rate thatʼs used to convert the invoiceʼs total amount with tax to the corporate currency. Available in version 63.0 and later.

### CorporateCurrencyIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The currency ISO code of the corporate currency. Available in version 63.0 and later.

### Date

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when this payment record was created.

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date that this payment takes effect.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Email address of the user who initiated the payment.

### FunctionalCurrencyCnvAmount

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The Amount value in functional currency.

### FunctionalCurrencyCvsnDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The date on which the Amount value is converted into functional currency.

### FunctionalCurrencyCvsnRate

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The exchange rate that's used to convert the Amount value into functional currency.

### FunctionalCurrencyIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The ISO code of the functional currency.

### GatewayDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The gateway provides this date for reference following a successful gateway communication.

### GatewayRefDetails

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Additional data that can’t be stored in other fields on the payment record. You can use this field for transactions following the initial transaction that creates the payment record. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

### GatewayRefNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unique transaction ID created by the payment gateway.

### GatewayResultCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Gateway-specific result code that must map to a Salesforce-specific result code. One Salesforce result code can map to multiple gateway result codes.

### GatewayResultCodeDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the gateway’s result code.

### ImpactAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Shows the payment’s financial impact against the customer’s accounts receivable. If the payment is valid, this value is the negative of the payment amount. If the payment is voided, this value is 0.

### IpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The IP address of the user who initiated the payment.

### LegalEntityAccountingPeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The legal entity accounting period of the payment.
- **Relationship name:** LegalEntityAccountingPeriod
- **Relationship type:** relationship
- **Refers to:** LegalEntyAccountingPeriod

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The legal entity used in this invoice. This field is a relationship field.
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### MacAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The MAC address of the person who initiated the payment.

### NetApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total payment amount that has been applied, including adjustments.

### NetPaymentCreditApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** Total payment amount that has been credited. This amount is equal to TotalPaymentCreditApplied - TotalPaymentCreditUnapplied. This field is a calculated field.

### NetRefundApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total refund amount that has been applied to the payment, including adjustments.

### OrderPaymentSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Order payment summaries show the balances of each authorization, capture, and refund made against an order.
- **Relationship name:** OrderPaymentSummary
- **Relationship type:** relationship
- **Refers to:** [OrderPaymentSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderpaymentsummary.html)

### PaymentAuthorizationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The authorization record for this payment. If there's a delayed capture (when the capture occurs after the authorization), all captures must be made against a previously successful authorization transaction.

This field is a relationship field.
- **Relationship name:** PaymentAuthorization
- **Relationship type:** relationship
- **Refers to:** [PaymentAuthorization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentauthorization.html)

### PaymentGatewayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the payment gateway that processed the payment. If there’s a delayed payment, the field is populated from the authorization record.

This field is a relationship field.
- **Relationship name:** PaymentGateway
- **Relationship type:** relationship
- **Refers to:** [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html)

### PaymentGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Payment groups organize all the payment transactions that have been made against a record such as an account or contract. If there’s a delayed payment, the field is populated from the authorization record.

This field is a relationship field.
- **Relationship name:** PaymentGroup
- **Relationship type:** relationship
- **Refers to:** [PaymentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgroup.html)

### PaymentInitiationSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The payment initiation source of the payment.
- **Relationship name:** PaymentInitiationSource
- **Relationship type:** relationship
- **Refers to:** [PaymentInitiationSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentinitiationsource.html)

### PaymentIntentGuid

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Unique ID of the payment sent to Stripe or PayPal. Links the Payments Merchant Account record with the payment at the payment provider.

### PaymentIntentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The payment intent associated with this payment. Available only if your org has a Salesforce Payments license with the Payments permission enabled.
- **Relationship name:** PaymentIntent
- **Relationship type:** relationship
- **Refers to:** [PaymentIntent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentintent.html)

### PaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The payment method that the customer used to provide this payment information.

This field is a relationship field.
- **Relationship name:** PaymentMethod
- **Relationship type:** polymorphic
- **Refers to:** [AlternativePaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html), [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [DigitalWallet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalwallet.html), [PaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentmethod.html)

### PaymentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-created unique ID for this payment record.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Phone number of the customer who initiated the payment.

### ProcessingMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines whether the payment has been made outside of the payment platform.
- **Possible values:**
  - **External** — External
  - **Salesforce** — Salesforce

### SfResultCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Salesforce-specific result code that can map to one or more gateway result codes. We recommend configuring the payment gateway adapter layer to map gateway result codes to the appropriate Salesforce result code.
- **Possible values:**
  - **Decline** — Decline
  - **Indeterminate** — Indeterminate
  - **PermanentFail** — PermanentFail
  - **RequiresReview** — RequiresReview
  - **Success** — Success
  - **SystemError** — SystemError
  - **ValidationError** — ValidationError

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines the state of this payment.

Users can manually change the Status field’s values as follows:

- Draft to Processed
- Processed to Canceled
- Draft to Canceled
- **Possible values:**
  - **Canceled** — Canceled
  - **Draft** — Draft
  - **Processed** — Processed

### TotalApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount of this payment’s balance that has been applied against an invoice.

### TotalPaymentCreditApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The total amount of all credit types that have been applied against this payment. This field is a calculated field.

### TotalPaymentCreditUnapplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The total amount of all credit types that haven't been applied against this payment. This field is a calculated field.

### TotalRefundApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount of a refund that has been applied against this payment.

### TotalRefundUnapplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount of a previously applied refund that has since been unapplied from this payment.

### TotalUnapplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount of this payment that was previously applied and then unapplied.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines how the customer used this payment.
- **Possible values:**
  - **Capture** — Capture
  - **Sale** — Sale

### PaymentLinkGmvDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 69.0
- **Description:** Date and time used to record the gross merchandise value (GMV) attribution for the associated payment link. Available only if your org has a Salesforce Payments license with the Payments permission enabled.

### PaymentLinkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 69.0
- **Description:** The payment link associated with this payment. Available only if your org has a Salesforce Payments license with the Payments permission enabled.
- **Relationship name:** PaymentLink
- **Relationship type:** relationship
- **Refers to:** [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

