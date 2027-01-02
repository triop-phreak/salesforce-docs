---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08204cb46a0bde3670bb0f7f813303fb2f0a70b2574bebd7d2eec53f9f584a6a
title: BillingBatchScheduler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-billingbatchscheduler.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingbatchscheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09e25f8a47e3643d88655824b91152e3780cf607d283cd4b1746a3e75b256527
products:
  - Salesforce Platform
---

# BillingBatchScheduler

Represents a scheduled processing job that triggers recurring invoice batch runs and payment batch runs in Subscription Management.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingbatchscheduler.md).

## Fields

### BillingSchedulerName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the scheduler.

### Comments

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Optional field for comments about the scheduler.

### CronExpression

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Determines how often the scheduler recurs.

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date when the scheduler stops triggering batch processing jobs.

### FrequencyCadence

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Indicates how often the scheduler triggers the invoice batch run or the payment batch run.
- **Possible values:**
  - **Daily** — Daily — The scheduled job recurs every day.
  - **Monthly** — Monthly — The scheduled job recurs every month.
  - **Once** — Once — The scheduled job occurs one time and doesn’t recur.
  - **Weekly** — Weekly — The scheduled job recurs every week.

### FrequencyOptions

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Derived field that stores the scheduler configuration.

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Indicates the type of batch processing job that the scheduler triggers.
- **Possible values:**
  - **Invoice** — Invoice — The scheduler starts a batch invoice run.
  - **Payment** — Payment — The scheduler starts a batch payment run.

### NextRunTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The date and timestamp of the next scheduled batch invoice run or batch payment run are shown in the user's time zone.

### RecurringSubType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Specifies the frequency at which the batch processing job recurs when the `FrequencyCadence` is set to *Monthly*.
- **Possible values:**
  - **Every** — Every — The processing job recurs at every instance of the frequency of the value. For example, if the `RecurringSubType` is `Every` and the `FrequencyCadence` is `Weekly`, then the batch processing job recurs every week.
  - **SpecificDate** — SpecificDate — The scheduler triggers the batch processing job on the selected date. For example, if the selected date is `5`, and the `FrequencyCadence` is `Monthly`, then the job recurs on the fifth day of each month.

### RecurringType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Specifies the frequency at which the batch processing job is repeated when the `FrequencyCadence` is set to *Weekly*.
- **Possible values:**
  - **Every** — Every

### RecursOn

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Specifies the interval at which the scheduler triggers a batch processing job.

If the FrequencyCadence is `Monthly`, you must select either the specific date or the interval when the schedule triggers the job.

**Example:** To tell the scheduler to trigger the job on the first Monday of the month, set the following fields:
- **Possible values:**
  - **First** — First
  - **Fourth** — Fourth
  - **Last** — Last
  - **Second** — Second
  - **Third** — Third
  - **FrequencyCadence** — FrequencyCadence
  - **RecursOn** — RecursOn
  - **RecursOnDay** — RecursOnDay

### RecursOnDate

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** Specifies the date on which the scheduler triggers a batch processing job.

**Example:** To tell the scheduler to trigger the job on the fifth day of the month, set the following fields:

- `FrequencyCadence`=`Monthly`
- `RecursOnDate`=`5`

**Example:** To tell the scheduler to trigger the job on the second to last day of the month, set the following fields:

- `FrequencyCadence`=`Monthly`
- `RecursOnDate`=`SecondToLast`

If you select `Last`, `SecondToLast`, or `ThirdToLast`, the date of the batch processing job varies depending on the number of days in the month.

For example, suppose `SecondToLast` is selected. If the month has 30 days, such as June, then the batch processing job occurs on the 28th day. If the month has 31 days, such as July, then the batch processing job occurs on the 29th day.

### RecursOnDay

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** Specifies the day on which the scheduler triggers a batch processing job.

If the `FrequencyCadence` field is set to `Weekly`, then you must select the day when the scheduler runs. The scheduler recurs every week on the selected day; for example, weekly on Monday.
- **Possible values:**
  - **Sunday** — Sunday
  - **Monday** — Monday
  - **Tuesday** — Tuesday
  - **Wednesday** — Wednesday
  - **Thursday** — Thursday
  - **Friday** — Friday
  - **Saturday** — Saturday

### RunCriteriaId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the filter criteria that’s defined for the invoice batch run or the payment batch run.

This field is a polymorphic relationship field.
- **Relationship name:** RunCriteria
- **Relationship type:** polymorphic
- **Refers to:** GeneralLedgerAcctAsgntRule, [InvoiceBatchRunCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchruncriteria.html), PaymentBatchRunCriteria

### ShouldExcludeWkendAndHldy

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Default value:** false

### ShouldGenerateInvoiceDocuments

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Default value:** false

### ShouldRunDpeOnCore

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Default value:** false

### ShouldStartRunImmediately

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Default value:** false

### StartDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date when the scheduler triggers its first batch processing job.

### StartTime

- **Type:** time
- **Properties:** Filter, Sort
- **Description:** The time when the scheduler triggers the batch processing job.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the scheduler. Only Active schedulers can trigger batch processing jobs.
- **Possible values:**
  - **Active** — Active
  - **Canceled** — Canceled
  - **Draft** — Draft
  - **Inactive** — Inactive

### TimeZone

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The time zone is either the value selected when the run was configured, or it's the user's time zone. The time zone is shown in Greenwich Mean Time (GMT).

