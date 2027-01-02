---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c240f7557305d3fe4cc8efdf0a3306601acbac916511a2b1efa86f358233fe29
title: OrderPaymentSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderpaymentsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderpaymentsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3968a1fc484a6ad25ed2e330907e305ee2e376629ac12b9c667b5713e6e99de
products:
  - Salesforce Platform
---
# OrderPaymentSummary

Represents the current properties and state of payments using a single payment method that are applied to one OrderSummary.

Unlike most summary objects, an OrderPaymentSummary isn’t related to a similarly named order payment object. Instead, it combines values from multiple payment objects that use the same payment method and apply to the same OrderSummary.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs or if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AuthorizationAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that has been authorized.

### AuthorizationReversalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the AuthorizationAmount that has been reversed.

### AvailableToCaptureAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that’s available to be captured. Equal to AuthorizationAmount minus (CapturedAmount and PendingCaptureAmount and AuthorizationReversalAmount and PendingReverseAuthAmount). However, if the calculated amount is a negative number, this value is 0.

### AvailableToRefundAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that’s available to be refunded. Equal to CapturedAmount plus PendingCaptureAmount minus (RefundedAmount and PendingRefundAmount). However, if the calculated amount is a negative number, this value is 0.

### BalanceAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total balance of all payments associated with this summary object.

### CapturedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that has been captured.

### FullName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The full name of the payment method user.

### LastPaymentGatewayLogId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the most recent payment gateway log associated with the OrderPaymentSummary.
- **Relationship name:** LastPaymentGatewayLog
- **Relationship type:** relationship
- **Refers to:** [PaymentGatewayLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgatewaylog.html)

### LastPaymentGatewayMessage

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The most recent message received from the payment gateway associated with the OrderPaymentSummary.

### Method

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the OrderPaymentSummary.

### OrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the OrderSummary associated with the OrderPaymentSummary.
- **Relationship name:** OrderSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### PaymentCreditedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** Total amount of credit associated with this OrderPaymentSummary.

### PaymentMethodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the payment method associated with this OrderPaymentSummary.
- **Relationship name:** PaymentMethod
- **Relationship type:** polymorphic
- **Refers to:** [AlternativePaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-alternativepaymentmethod.html), [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [DigitalWallet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalwallet.html), [PaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentmethod.html)

### PendingAuthorizationAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that’s pending authorization.

### PendingCaptureAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that’s pending capture.

### PendingRefundAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that’s pending refund.

### PendingReverseAuthAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the AuthorizationAmount that’s pending reversal.

### RefundedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Amount of the OrderPaymentSummary that was refunded.

### ReservedBalanceTotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** Calculated field that summarizes the ReservedBalanceAmount for all OrderPaymentSummaryReferences for the OrderPaymentSummary.

### Type

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** The payment method type associated with the OrderPaymentSummary. For example, `visa`, `mastercard`, `check`, or `giftcard`.

### PaymentStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 69.0
- **Description:** The overall payment status of the order payment summary.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderPaymentSummaryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [OrderPaymentSummaryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrderPaymentSummaryOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrderPaymentSummaryShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

