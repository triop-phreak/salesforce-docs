---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba33a4e4010be10687ffef3058634a243594224e913115028b71e92f5503d63
title: PaymentScheduleTreatmentDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymentscheduletreatmentdtl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatmentdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45d363d3ab7d037b455de2c38a8f00e184fc7673e90d79f9a8ac5aca8cb37849
products:
  - Salesforce Platform
---
# PaymentScheduleTreatmentDtl

Contains configuration information for the payment schedule treatment detail.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatmentdtl.md).

## Fields

### DateOffset

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A number equal to or less than 0. The date offset is subtracted from the processing date reference to determine the processing date.

For example, suppose that the invoice due date is 01/17/2022 and offset is -7. In this case, the payment schedule item is processed by the jobs that run on or before 01/10/2022.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The user-entered description of the payment schedule treatment detail.

### InstallmentPaymentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates how the payment amount is divided into multiple payments.
- **Possible values:**
  - **Percentage** — Percentage

### PaymentMethodSelectionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates how the payment method is specified.
- **Possible values:**
  - **Manual** — Manual — the payment method is entered by a user
  - **MostRecentAutopay** — MostRecentAutopay — the payment method is the most recent automatic payment method used

### PaymentRunMatchingValue

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Possible values:**
  - **AMER** — AMER
  - **APAC** — APAC
  - **EMEA** — EMEA

### PaymentScheduleTreatmentDetailNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for this payment schedule treatment detail.

### PaymentScheduleTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related payment schedule treatment.

This field is a relationship field.
- **Relationship name:** PaymentScheduleTreatment
- **Relationship type:** masterdetail
- **Refers to:** [PaymentScheduleTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatment.html)

### Percentage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Indicates the percentage of the source amount that is used to create the payment schedule.

### ProcessingDateReference

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the source of the reference date.
- **Possible values:**
  - **InvoiceDueDate** — InvoiceDueDate — use the invoice’s due date as the date reference
  - **UserInputDate** — UserInputDate — User Input DateAvailable in API version 65.0 and later with Financial Services and Automotive Cloud.

### PymtSchdDistributionMethodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The distribution method that contains the information on how to create the payment schedule items.

This field is a relationship field.
- **Relationship name:** PymtSchdDistributionMethod
- **Relationship type:** relationship
- **Refers to:** [PymtSchdDistributionMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pymtschddistributionmethod.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentScheduleTreatmentDtlHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

