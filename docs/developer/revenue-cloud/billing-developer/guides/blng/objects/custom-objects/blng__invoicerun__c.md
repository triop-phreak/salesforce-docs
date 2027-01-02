---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaf765a80eff0a824b3718710f8c97745dbf117df43680ccc67625b59cb52af1
title: blng__InvoiceRun__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__invoicerun__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoicerun__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e38d76fff03feb8e15f923b12dd64f99aededb255090af6d983dfc7d9fba1cc1
products:
  - Salesforce Billing
---

# blng__InvoiceRun__c

During an invoice batch run, all billing schedules that meet the specified criteria are processed, resulting in the generation of invoices.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the invoice run when multiple currencies are enabled.

### `LastActivityDate`

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** The timestamp of when a user had last associated a task or event action with the invoice run.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the invoice run was last modified.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when a user last viewed this record, a record related to this record, or a list view. If this value is null, it's possible the user accessed this record or list view (`LastReferencedDate`) but didn't view it.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the invoice run.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** A system-generated field that specifies the ID of the user who created the BillingBatchScheduler record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `blng__ApexJobId__c`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** A unique job ID number that specifies the Apex job queue line status of the invoice run.

### `blng__CleanUpStatus__c`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Clean-up invoice runs to correct any system errors, and reset order products and usage summaries. Valid values are:

-   `Completed`
-   `Completed with errors`
-   `Started`

### `blng__CompletedTime__c`

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The timestamp when the invoice run finished processing.

### `blng__InvoiceDate__c`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The invoice date stamp on the invoice run.

### `blng__InvoiceScheduler__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A scheduled processing job triggered by the billing batch scheduler. This is a relationship field.

**Relationship Name:** blng__InvoiceScheduler__r

**Relationship Type:** Lookup

**Refers To:** blng__InvoiceScheduler__c

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Optional user-defined information about the scheduler.

### `blng__PercentageComplete__c`

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The percentage of completion of the invoice run.

### `blng__ProgressBar__c`

**Type:** string

**Properties:** Filter, Nillable, Sort

**Description:** A horizontal progress bar displaying the completion status of the invoice run. This field is a calculated field.

### `blng__StartTime__c`

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The timestamp of when the invoice run started processing.

### `blng__StatusIndicator__c`

**Type:** string

**Properties:** Filter, Nillable, Sort

**Description:** The color-coded visual status of the invoice run. This is a calculated field.

### `blng__Status__c`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The state of the invoice run. Valid values are:

-   `Completed`
-   `Completed with errors`
-   `Started`
-   `Canceled`
-   `Failed`
-   `Stopped`

The default value is `Started`.

### `blng__TargetDate__c`

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Billing schedules having the next billing date before this date is picked up for invoicing.

