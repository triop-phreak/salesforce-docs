---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4aa43c6f3a353db3c426f66c027e9420879a840dcdf2895200d5bb9e3ad327b
title: PaymentScheduleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentscheduleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3344c03da02b0e59f5cfbd616983b60123f21e99ec61517ca112e8e84ff4afcb
products:
  - Salesforce Platform
---
# PaymentScheduleItem

A payment schedule contains one or more payment schedule items, where each item represents one payment to be processed. Each of a schedule’s items can have different payment configuration fields, such as payment methods, payment dates, and payment accounts. When a payment scheduler launches a payment run, the run evaluates active payment schedule items, and picks them up for payment processing if they align with the scheduler’s payment criteria.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduleitem.md).

## Fields

### AppliedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Optional user-defined comments.

### IsRetriableAsSameRequest

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** false

### LastPaymentGatewayLogId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The most recent payment gateway log created following a payment gateway request to make a payment based on the payment schedule item.

This is a relationship field.
- **Relationship name:** LastPaymentGatewayLog
- **Relationship type:** relationship
- **Refers to:** [PaymentGatewayLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentgatewaylog.html)

### MaximumRetryCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### NextPaymentRetryTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 66.0

### PaymentAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The account assigned to payments made from the payment schedule item. When a payment schedule item is created, its `PaymentAccountId` inherits the payment schedule’s `DefaultPaymentAccountId`. However, you can provide a new `PaymentAccountId` at any time. If you change the `PaymentAccountId`, only payments made after the change use the new account.

This is a relationship field.
- **Relationship name:** PaymentAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### PaymentBatchRunId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The payment batch run that evaluated the payment schedule item for payment processing.

This is a relationship field.
- **Relationship name:** PaymentBatchRun
- **Relationship type:** relationship
- **Refers to:** PaymentBatchRun

### PaymentGatewayErrorCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0

### PaymentGatewayErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### PaymentGatewayRespStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 64.0

### PaymentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The payment that a payment run created for the payment schedule item after picking up the parent payment schedule. This field is unique within your organization

This is a relationship field.
- **Relationship name:** Payment
- **Relationship type:** relationship
- **Refers to:** [Payment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-payment.html)

### PaymentInitiationSourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** PaymentInitiationSource
- **Relationship type:** relationship
- **Refers to:** [PaymentInitiationSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentinitiationsource.html)

### PaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The payment method assigned to payments created from the payment schedule item. When a payment schedule item is created, its `PaymentMethodId` inherits the payment schedule’s `DefaultPaymentMethodId`. However, you can provide a new `PaymentMethodId` at any time. If you change the `PaymentMethodId`, only payments made after the change use the new account.
- **Relationship name:** PaymentMethod
- **Relationship type:** polymorphic
- **Refers to:** [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### PaymentProcessingMessage

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Shows information about whether the payment creation process has completed.

### PaymentRetryCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0

### PaymentRunMatchingValue

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value used to match a payment schedule item to a payment run based on the payment run’s matching criteria.

### PaymentScheduleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The parent payment schedule for the payment schedule item.

This is a relationship field.
- **Relationship name:** PaymentSchedule
- **Relationship type:** masterdetail
- **Refers to:** [PaymentSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedule.html)

### PaymentScheduleItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** User-defined reference number for the payment schedule item.

### PaymentSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The feature that caused a payment to be created from the payment schedule item.
- **Possible values:**
  - **PaymentRun** — PaymentRun

### PaymentsReceived

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The payment received from the borrower for the payment schedule item. with Financial Services and Automotive Cloud.

### ProcessedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of the payment schedule item that has been processed for payment and converted to a payment record.

### RequestedAmount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The initial amount of the payment schedule item upon creation.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the payment schedule item.
- **Possible values:**
  - **Applied** — Applied
  - **Apply Failed** — Apply Failed
  - **Approval Pending** — Approval Pending
  - **Canceled** — Canceled — `ProcessedAmount`.
  - **Deferred Payment** — Deferred Payment
  - **Payment Waived Off** — Payment Waived Off

### TargetPaymentProcessingDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date after picking up a payment schedule item that the payment run makes a payment request to the payment gateway.

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Specifies the usage type for the record.

Possible value is:

Available in API version 62.0 and later with Financial Services and Automotive Cloud.
- **Possible values:**
  - **CollectionPlan** — CollectionPlan

