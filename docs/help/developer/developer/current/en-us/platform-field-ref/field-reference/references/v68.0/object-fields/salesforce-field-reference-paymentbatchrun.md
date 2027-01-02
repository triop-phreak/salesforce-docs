---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99d3774932bdee35663867c03363ac4dd40eaa0f2c26cd4d8339b0d342306674
title: PaymentBatchRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentbatchrun.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentbatchrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba3cec2aa163b54add8532114bc6fbceeff4a4d8a527d457f6a0555bc786a4d3
products:
  - Salesforce Platform
---

# PaymentBatchRun

Represents a batch processing job that processes payments in Billing. During a payment batch run, all the payment schedules that meet the specified criteria are processed and the corresponding Payment records are created. These payments are then applied to invoices or invoice lines. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentBatchRun in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingBatchSchedulerId`|Billing Batch Scheduler ID|reference| |18| | |
|`Comments`|Comments|textarea| |1000| | |
|`CompletionTime`|Completion time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Payment Batch Run ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPaymentRetry`|Payment Retry|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentBatchRunNumber`|Payment Batch Run Number|string| |255| | |
|`StartTime`|Start time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalFailedScheduleItems`|Total Failed Schedule Items|int|9| | | |
|`TotalFilteredScheduleItems`|Total Filtered Schedule Items|int|9| | | |
|`TotalProcessedScheduleItems`|Total Processed Schedule Items|int|9| | | |
|`TotalScheduleItemsApplied`|Total Schedule Items Applied|int|9| | | |
|`TotalScheduleItemsApplyFailed`|Total Schedule Items Apply Failed|int|9| | | |

## PaymentBatchRunHistory

History for tracked fields of PaymentBatchRun.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Batch Run History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentBatchRunId`|Payment Batch Run ID|reference| |18| | |

## PaymentBatchRunShare

Sharing for PaymentBatchRun.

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

