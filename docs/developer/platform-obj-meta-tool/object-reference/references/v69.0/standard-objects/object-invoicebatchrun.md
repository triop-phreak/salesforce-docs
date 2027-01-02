---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e93871254ba38f5f7f5e9f0c3e2323ac36c84329f7fecf7c35a2fcb0f4c39a10
title: InvoiceBatchRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-invoicebatchrun.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c40b56916e3a3bcaf51d8e24c3661de555de47871699fd2f08b955615ec4782
products:
  - Salesforce Platform
---
# InvoiceBatchRun

Represents a batch processing job in Subscription Management or Billing (Revenue Cloud). During an invoice batch run, all billing schedules that meet the specified criteria are processed, resulting in the generation of invoices.

An invoice batch run, controlled by a scheduler, tells the system to start the run at a scheduled date and time. The scheduler also includes matching criteria, which are used to evaluate the billing schedules. Billing schedules that meet the specified criteria are included for processing in the invoice batch run.

When an invoice batch run is started, Subscription Management or Billing (Revenue Cloud):

- Evaluates the billing schedule to see if it meets the criteria for inclusion in the batch invoice run.
- Generates an invoice record with a pending state.
- Makes calls to an external tax provider.
- Adds the tax to the invoice.
- Summarizes information about the billing schedules that were included in the invoice batch run and displays this information in the Invoice Batch Run record.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.md).

## Fields

### BillingBatchSchedulerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related billing batch scheduler.

This field is a relationship field.
- **Relationship name:** BillingBatchScheduler
- **Relationship type:** relationship
- **Refers to:** [BillingBatchScheduler](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingbatchscheduler.html)

### Comments

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Optional user-defined information about the scheduler.

### CompletionTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp when the invoice batch run finished processing.

### CreditApplicationStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 62.0

### DocGenCompletionTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0

### DocGenStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0

### DocGenStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### DocGenerationBatchProcessId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** DocGenerationBatchProcess
- **Relationship type:** relationship
- **Refers to:** DocGenerationBatchProcess

### ForecastEndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### ForecastStartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### InvoiceBatchRunNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated sequential number.

### InvoiceDocsGenFailed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0

### InvoiceDocsGenerated

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### RecoveryStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Indicates the state of the invoice batch run recovery process.
- **Possible values:**
  - **CompletelyRecovered** — CompletelyRecovered — All billing schedules included in the recovery run were reset to `Ready for Invoicing`. These billing schedules are included in the next scheduled invoice batch run.
  - **PartiallyRecovered** — PartiallyRecovered — Some, but not all, billing schedules that were part of the recovery run were reset to `Ready for Invoicing`. The billing schedules that were recovered are included in the next scheduled invoice batch run. The billing schedules that weren’t successfully recovered must be manually reset to `Ready for Invoicing` so they can be processed.
  - **RecoveryFailed** — RecoveryFailed — The recovery job was unsuccessful. This value is available in API version 57.0 and later.
  - **RecoveryStarted** — RecoveryStarted — The recovery job is in process.

### StartTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Timestamp when the invoice batch run started processing.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The state of the invoice batch run.

The default value is `Started`.
- **Possible values:**
  - **Canceled** — Canceled — This value is available in API version 57.0 and later.
  - **Completed** — Completed
  - **Failed** — Failed
  - **Started** — Started (default)
  - **Stopped** — Stopped — This value is available in API version 57.0 and later.
- **Default value:** Started

### StatusSubtype

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 63.0

### TotBillSchdUpdtDurDrftToPost

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The total billing schedules updated during the draft to posted run.

This field is available when Billing (Revenue Cloud) is enabled.

### TotalBillSchedRecovered

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The number of billing schedules that were part of the recovery run that were reset to `Ready for Invoicing`. These billing schedules are included in the next scheduled invoice batch run.

### TotalBillSchedUnrecovered

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The number of billing schedules that were part of the recovery run that weren't reset to `Ready for Invoicing`. These billing schedules that weren’t successfully recovered must be manually reset to `Ready for Invoicing` so they can be processed.

### TotalBillingSchedulesFailed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total number of billing schedules that weren’t successfully processed. When a billing schedule isn’t successfully processed, then the system doesn’t generate an invoice for it. For details about errors, check the Revenue Transaction Error Log.

### TotalBsSuccessfullyProcessed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total number of billing schedules for which the system was able to generate and process invoices.

### TotalDraftInvoiceAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The sum of the invoice amounts for invoices in `Draft` status.

This field is available when Billing (Revenue Cloud) is enabled.

### TotalDraftInvoices

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The total number of invoices in `Draft` status generated in the batch run.

This field is available when Billing (Revenue Cloud) is enabled.

### TotalFilteredBillingSchedules

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total number of billing schedules that met the invoice run scheduler’s matching criteria. The matching criteria specify which billing schedules are included in the invoice batch run. Its field label is Total Matching Billing Schedules.

### TotalForecastLines

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### TotalForecastedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### TotalInvSuccessfullyProcessed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total number of invoices that were successfully processed.

When Billing (Revenue Cloud) is enabled, the field's value is either the same as `TotalPostedInvoices` or `TotalDraftInvoices` based on the Invoice Status selected when the Invoice Scheduler is set up.

### TotalInvoicedAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total amount of income including taxes represented by the successfully processed invoices.

### TotalInvoicesCanceled

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The total number of invoices that weren't processed. To find out what went wrong, check the Revenue Transaction Error Log. Fix the errors, then run the invoice batch run recovery process.

### TotalInvoicesFailed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total number of invoices that weren’t processed successfully. To find out what went wrong, check the Revenue Transaction Error Log. Then fix the errors and run the invoice batch run recovery process.

### TotalInvoicesGenerated

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The total number of invoices that were generated from the billing schedules processed by the invoice batch run.

### TotalPostedInvoices

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** The total number of invoices in `Posted` status generated during the batch run.

This field is available when Billing (Revenue Cloud) is enabled.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [InvoiceBatchRunChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [InvoiceBatchRunFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [InvoiceBatchRunHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [InvoiceBatchRunOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [InvoiceBatchRunShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

