---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7064a6fef09de0b0a9bca463f9869e4927237dd22a2eca0ce3d1e289b4d355cf
title: PaymentAuthorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentauthorization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentauthorization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc4759a3d8d1c4b8d9cee560899218a938adcdc95ac710d601a2de57710b33ec
products:
  - Salesforce Platform
---
# PaymentAuthorization

Represents a single payment authorization event where users can capture or reverse a payment against a reserve of funds.

A common type of payment authorization occurs when a user sees a pending transaction against their credit card account.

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
- **Description:** Customer account.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The amount authorized for the payment event.

### Balance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Authorized amount – total processed captured amount – total processed authorization reversal amount. Balance can be positive or negative.

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Users can enter comments to provide additional details about the authorization.

### Date

- **Type:** datetime
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** By default, the day the authorization record was created. Users can also enter a different date. Editable only when the payment authorization’s status is Draft.

### EffectiveDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date on which the authorization takes effect. Editable only when the payment authorization’s status is Draft.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Email address of the person who initiated the payment.

### ExpirationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Authorizations can’t be captured after their expiration dates.

### GatewayAuthCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Authorization approval code from the payment gateway.

### GatewayDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that of the gateway communication that leads to the successful payment authorization.

### GatewayRefDetails

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Additional data that can’t be stored in other fields on the payment record. You can use this field for transactions following the initial transaction that creates the payment record. You can use any data that isn’t normalized in financial entities. This field has a maximum length of 1000 characters and can store data as JSON or XML.

### GatewayRefNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unique transaction ID from the payment gateway.

### GatewayResultCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Gateway-specific result code. Must be mapped to a Salesforce-specific result code.

### GatewayResultCodeDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the gateway’s result code. This field is useful for providing more information around why the gateway returned a certain result code.

### IpAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The IP address of the user who initiated the payment authorization.

### MacAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The MAC address of the person who initiated the payment.

### OrderPaymentSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Order payment summaries show the balances of each authorization, capture, and refund made against an order.
- **Relationship name:** OrderPaymentSummary
- **Relationship type:** relationship
- **Refers to:** [OrderPaymentSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderpaymentsummary.html)

### PaymentAuthorizationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-provided unique ID for a payment authorization record.

### PaymentGatewayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Salesforce payment gateway record that created this authorization. This gateway will be used for subsequent captures.

This is a relationship field.
- **Relationship name:** PaymentGateway
- **Relationship type:** relationship
- **Refers to:** [PaymentGateway](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgateway.html)

### PaymentGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Payment groups organize all the payment transactions that have been made against a record such as an account or contract. Populated from the authorization record if there is delayed payment.

This is a relationship field.
- **Relationship name:** PaymentGroup
- **Relationship type:** relationship
- **Refers to:** [PaymentGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgroup.html)

### PaymentIntentGuid

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** Unique ID of the payment sent to Stripe or PayPal. Links the Payments Merchant Account record with the payment at the payment provider.

### PaymentIntentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The payment intent that initiated or is associated with this payment authorization. Available only if your org has a Salesforce Payments license with the Payments permission enabled.
- **Relationship name:** PaymentIntent
- **Relationship type:** relationship
- **Refers to:** [PaymentIntent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentintent.html)

### PaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The customer payment method provided during this authorization.

This is a relationship field.
- **Relationship name:** PaymentMethod
- **Relationship type:** polymorphic
- **Refers to:** [AlternativePaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html), [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [DigitalWallet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalwallet.html), [PaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentmethod.html)

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Phone number of the person who initiated the payment.

### ProcessingMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines whether the payment has been made outside of the payment platform.
- **Possible values:**
  - **External** — External — Transactions happened outside of the Salesforce payments platform.
  - **Salesforce** — Salesforce — Salesforce made and recorded an external call to the payment gateway.

### SfResultCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Salesforce-specific result code that can map to one or more gateway result codes. We recommend configuring the payment gateway adapter layer to map gateway result codes to the appropriate Salesforce result code.
- **Possible values:**
  - **Decline** — Decline — The gateway call failed, but it may still work if the transaction is attempted again. For example, the customer had insufficient funds or briefly lost their connection.
  - **Indeterminate** — Indeterminate — The gateway didn’t respond to the call. This response usually happens when Salesforce times out while waiting for a response from the gateway.
  - **PermanentFail** — PermanentFail — The gateway call failed and won’t work even if tried again. Gateway calls fail permanently for one of two reasons: Hard Decline: The customer’s payment account has been closed or terminated. Fraud: The gateway recognized the payment or payment method as known fraud.
  - **RequiresReview** — RequiresReview — The customer bank requires more information before completing the payment.
  - **Success** — Success — The gateway call succeeded.
  - **SystemError** — SystemError — Salesforce ended the payment request before receiving a response. For example, Salesforce lost credentials or access to its server. Salesforce ends payment calls if it doesn’t receive a response from the gateway within two minutes.
  - **ValidationError** — ValidationError — Customer payment data was incorrect, such as a misspelling in the credit card address or an incorrect CVV.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines the state of this payment.

Users can manually change the Status field’s values as follows:

- Draft to Processed
- Processed to Canceled
- Draft to Canceled
- **Possible values:**
  - **Canceled** — Canceled — This payment has been unapplied from its target and can to longer be allocated.
  - **Draft** — Draft — The payment can be edited before posting it and allocating it to a target.
  - **Failed** — Failed — Authorization for the payment failed.
  - **Pending** — Pending
  - **Processed** — Processed — This payment has been finalized and can be allocated against a target.

### TotalAuthReversalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of all processed authorization reversals against the payment authorization.

This is a calculated field.

### TotalPaymentCaptureAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of all authorization captures related to this payment authorization.

### PaymentLinkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 69.0
- **Description:** The payment link associated with this payment authorization. Available only if your org has a Salesforce Payments license with the Payments permission enabled.
- **Relationship name:** PaymentLink
- **Relationship type:** relationship
- **Refers to:** [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentAuthorizationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 69.0.

