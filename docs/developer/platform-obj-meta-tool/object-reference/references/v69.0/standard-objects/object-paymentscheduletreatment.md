---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afe03119a804aa6c0ca6c8f2b59075c96faa633816217e7f6883bfb81ed73cf0
title: PaymentScheduleTreatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentscheduletreatment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1bb869c9fd8224cededfa8979340cb721b13d385008a2269975fd2ad5da0e25
products:
  - Salesforce Platform
---
# PaymentScheduleTreatment

Contains configuration information for the payment schedule.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatment.md).

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The user-entered description of the payment schedule treatment.

### DueDateWindow

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### GroupingSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The user-entered name of the payment schedule treatment.

### PaymentSchedulePolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related payment schedule policy.

This field is a relationship field.
- **Relationship name:** PaymentSchedulePolicy
- **Relationship type:** relationship
- **Refers to:** [PaymentSchedulePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedulepolicy.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The payment schedule treatment’s status.
- **Possible values:**
  - **Active** — Active
  - **Canceled** — Canceled
  - **Draft** — Draft
  - **Inactive** — Inactive

### TriggerSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the action that caused the payment schedule treatment to be created.
- **Possible values:**
  - **InvoicePosted** — InvoicePosted — an invoice is posted
  - **UserAction** — UserAction — User ActionAvailable in API version 65.0 and later with Financial Services and Automotive Cloud.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentScheduleTreatmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

