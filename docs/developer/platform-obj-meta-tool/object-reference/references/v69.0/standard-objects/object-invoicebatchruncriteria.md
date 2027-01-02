---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cda8834e3dc27c645f3c3f742dd25a58f6ec9aa5f8a0c16f85e61f85efd07f89
title: InvoiceBatchRunCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-invoicebatchruncriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchruncriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d636eefb741c0cd50eb8742075f6ecb2c01292fbdb9e5baa409ade109fff6456
products:
  - Salesforce Platform
---
# InvoiceBatchRunCriteria

Represents a batch processing job and its required criteria in Subscription Management. During an invoice batch run, all billing schedules that meet the specified criteria are processed, resulting in the generation of invoices.

A scheduled invoice batch run tells the system to start the run at a scheduled date and time by using certain criteria. The scheduler includes the matching criteria, which are used to evaluate the billing schedules. Billing schedules that meet the specified criteria are included for processing in the invoice batch run.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchruncriteria.md).

## Fields

### BillingCycleCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### Comments

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Optional user-defined information about the batch run criteria.

### CriteriaExpression

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** The formula that specifies criteria for filtering the billing schedules. For example, we can filter billing schedules by currency code.

### CriteriaMatchType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of matching criteria required for the batch.

Valid value is `MatchAll`.

The default value is `MatchAll`.
- **Default value:** MatchAll

### ExpectedInvoiceStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The type of invoice a batch run generates.
- **Possible values:**
  - **Draft** — Draft
  - **Posted** — Posted

### InvoiceBatchRunCriteriaNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated sequential number.

### InvoiceDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### InvoiceDateOffset

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### IsFullSnapshot

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0

### IsInvoiceDateFromRunDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Default value:** false

### ShouldCatchUpBillRun

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Default value:** false

### TargetDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### TargetDateDayOfMonth

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### TargetDateMonthOffset

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### TargetDateOffset

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

