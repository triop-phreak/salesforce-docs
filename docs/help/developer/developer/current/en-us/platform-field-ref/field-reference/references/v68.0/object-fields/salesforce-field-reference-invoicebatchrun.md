---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa46de895aec1a5f188ecaff572744537faa886a3e41cd87518cd654c50f3197
title: InvoiceBatchRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoicebatchrun.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoicebatchrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32e7e1f43de83cd111aee2b2c4cf61a5d1bf49d0209dc3af9b072712acab18b7
products:
  - Salesforce Platform
---

# InvoiceBatchRun

Represents a batch processing job in Subscription Management or Billing (Revenue Cloud). During an invoice batch run, all billing schedules that meet the specified criteria are processed, resulting in the generation of invoices. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [InvoiceBatchRun](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoicebatchrun.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchJobId`|Run ID|reference| |18| | |
|`BillingBatchSchedulerId`|Billing Batch Scheduler ID|reference| |18| | |
|`Comments`|Comments|textarea| |1000| | |
|`CompletionTime`|Completion time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditApplicationStatus`|Credits Application Status|picklist| |255| | |
|`ForecastRunDate`|Forecast Run Date|date| | | | |
|`ForecastTargetDate`|Forecast Target Date|date| | | | |
|`Id`|Invoice Batch Run ID|id| |18| | |
|`InvoiceBatchRunNumber`|Invoice Batch Run Number|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobType`|Job Type|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecoveryStatus`|Recovery Status|picklist| |255| | |
|`StartTime`|Start time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`StatusSubtype`|Status Subtype|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotBillSchdUpdtDurDrftToPost`|Total Billing Schedules Updated During Draft to Posted|int|9| | | |
|`TotalBillSchedRecovered`|Total Billing Schedules Recovered|int|9| | | |
|`TotalBillSchedUnrecovered`|Total Billing Schedules Unrecovered|int|9| | | |
|`TotalBillingSchedulesFailed`|Total Billing Schedules Failed|int|9| | | |
|`TotalBsSuccessfullyProcessed`|Total Billing Schedules Successfully Processed|int|9| | | |
|`TotalDraftInvoiceAmount`|Total Draft Invoice Amount|currency| | |18|2|
|`TotalDraftInvoices`|Total Draft Invoices|int|9| | | |
|`TotalFilteredBillingSchedules`|Total Matching Billing Schedules|int|9| | | |
|`TotalForecastLines`|Total Forecast Lines|int|9| | | |
|`TotalForecastedAmount`|Total Forecasted Amount|currency| | |18|2|
|`TotalInvSuccessfullyProcessed`|Total Invoices Successfully Processed|int|9| | | |
|`TotalInvoicedAmount`|Total Invoiced Amount|currency| | |18|2|
|`TotalInvoicesCanceled`|Total Invoices Canceled|int|9| | | |
|`TotalInvoicesFailed`|Total Invoices Failed|int|9| | | |
|`TotalInvoicesGenerated`|Total Invoices Generated|int|9| | | |
|`TotalPostedInvoices`|Total Posted Invoices|int|9| | | |

## InvoiceBatchRunHistory

History for tracked fields of InvoiceBatchRun.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Invoice Batch Run History ID|id| |18| | |
|`InvoiceBatchRunId`|Invoice Batch Run ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InvoiceBatchRunShare

Sharing for InvoiceBatchRun.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

