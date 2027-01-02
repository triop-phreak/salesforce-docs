---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d018a4afd8e1d5c1eab91fbb31347fe93c41c2c3dcf20c9a1aa3ed03bfde9c06
title: PaymentSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymentschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62dee61df1455115e4d19b4cc1f4b4a402be635dc9dbfd89800128edbabd7753
products:
  - Salesforce Platform
---
# PaymentSchedule

The payment schedule represents a collection of payments that a customer wants to collect at different times for a certain record. A schedule contains one or more payment schedule items, where each item represents one payment to be processed. Each of a schedule’s items can have different payment configuration fields, such as payment methods, payment dates, and payment accounts. When a payment scheduler launches a payment run, the run evaluates active payment schedule items, and picks them up for payment processing if they align with the scheduler’s payment criteria.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedule.md).

## Fields

### AvailableRequestedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The payment schedule’s remaining amount available for the creation of payment schedule items. Equals `TotalRequestedAmount`–`TotalLineRequestedAmount`.

### CollectionPlanItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Relationship name:** CollectionPlanItem
- **Relationship type:** relationship
- **Refers to:** CollectionPlanItem

### Comments

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Optional user-defined comments.

### DefaultPaymentAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** When a payment run creates payments from a payment schedule item, it sets the payment’s account to the item’s `PaymentAccountId`. Upon payment schedule item creation, the item’s `PaymentAccountId` inherits the schedule’s `DefaultPaymentAccountId`. However, you can override the `PaymentAccountId` with a different account as needed. If you do, future payments made from the item use the new account.

This is a relationship field.
- **Relationship name:** DefaultPaymentAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### DefaultPaymentMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** When a payment run creates payments from a payment schedule ID, it sets the payment’s account to the item’s `PaymentMethodId`. Upon payment schedule item creation, the item’s `PaymentMethoId` inherits the schedule’s `DefaultPaymentMethodId`. However, you can override the `PaymentMethodId` with a different account as needed. If you do, future payments made from the item will use the new account.
- **Relationship name:** DefaultPaymentMethod
- **Relationship type:** polymorphic
- **Refers to:** [CardPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cardpaymentmethod.html), [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

### PaymentScheduleNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated reference number for the payment schedule.

### PaymentScheduleTreatmentDtlId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The payment schedule treatment detail associated with the payment schedule record.

This field is a relationship field. with Financial Services and Automotive Cloud.
- **Relationship name:** PaymentScheduleTreatmentDtl
- **Relationship type:** relationship
- **Refers to:** [PaymentScheduleTreatmentDtl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatmentdtl.html)

### PaymentSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Specifies the name of the funding source that is used to fulfill a payment commitment. with Financial Services and Automotive Cloud.

### ReferenceEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The object that receives payments as a result of payment schedule items processed from the payment schedule.

This is a polymorphic relationship field.
- **Relationship name:** ReferenceEntity
- **Relationship type:** polymorphic
- **Refers to:** CollectionPlan, [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### RemainingAmountToBeProcessed

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total pending amount of payment schedule items that haven’t yet been processed for payment. Equals `TotalLineRequestedAmount` – `TotalProcessedAmount`.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the payment schedule.
- **Possible values:**
  - **Accepted** — Accepted
  - **Approval Pending** — Approval Pending
  - **Canceled** — Canceled
  - **Completed** — Completed
  - **Draft** — Draft
  - **On Hold** — On Hold
  - **Open** — Open
  - **Rejected** — Rejected

### TotalAppliedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of all payment schedule items that have been applied to payments.

This is a calculated field.

### TotalCanceledAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of all `RequestedAmount` values on payment schedule items with a status of Canceled.

### TotalPaymentScheduleItemAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total amount allocated from the payment schedule to its payment schedule items. Equals the sum of each payment schedule item’s `RequestedAmount` – the sum of each payment schedule item’s `Canceled Amount`.

### TotalPaymentsReceived

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The cumulative sum of payments received for all payment schedule items linked to a payment schedule.

This field is a calculated field. with Financial Services and Automotive Cloud.

### TotalProcessedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of `ProcessedAmount` values on payment schedule items with a status of Processed.

### TotalRequestedAmount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The total amount available for a payment schedule to distribute to its payment schedule items. The sum of payment schedule items can’t be greater than the `TotalLineRequestedAmount` of the parent payment schedule.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The type of payment for which the payment schedule is created. with Financial Services and Automotive Cloud.
- **Possible values:**
  - **PaymentPlan** — PaymentPlan — Payment Plan
  - **PromiseToPay** — PromiseToPay — Promise to Pay

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** Specifies the usage type for the record.

Possible value is:

Available in API version 62.0 and later with Financial Services and Automotive Cloud.
- **Possible values:**
  - **CollectionPlan** — CollectionPlan

