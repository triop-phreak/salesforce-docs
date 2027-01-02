---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63ee12aeeb808ffcb1cbdde7d7353f2e3e68740f9ab7f73b8f03aff1aa85354e
title: InvoiceBatchRunCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoicebatchruncriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoicebatchruncriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eba195c0820548f6d39e2d85ed80caa6c1c10e63e4fb31917c10083f6b91e9e8
products:
  - Salesforce Platform
---

# InvoiceBatchRunCriteria

Represents a batch processing job and its required criteria in Subscription Management. During an invoice batch run, all billing schedules that meet the specified criteria are processed, resulting in the generation of invoices. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [InvoiceBatchRunCriteria](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoicebatchruncriteria.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingCycleCount`|Billing Period Count|int|9| | | |
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CriteriaExpression`|Criteria Expression|textarea| |1000| | |
|`CriteriaMatchType`|Criteria Match Type|picklist| |255| | |
|`ExpectedInvoiceStatus`|Expected Invoice Status|picklist| |255| | |
|`Id`|Invoice Batch Run Criteria ID|id| |18| | |
|`InvoiceBatchRunCriteriaNumber`|Invoice Batch Run Criteria Number|string| |255| | |
|`InvoiceDate`|Invoice Date|date| | | | |
|`InvoiceDateOffset`|Invoice Date Offset|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInvoiceDateFromRunDate`|Invoice Date From Run Date|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ShouldCatchUpBillRun`|Should Catch Up Bill Run|boolean| | | | |
|`ShouldRecalculateAllForecastLn`|Recalculate All Forecast Lines|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetDate`|Target Date|date| | | | |
|`TargetDateDayOfMonth`|Target Date Day Of Month|int|9| | | |
|`TargetDateMonthOffset`|Target Date Month Offset|int|9| | | |
|`TargetDateOffset`|Target Date Offset|int|9| | | |

## InvoiceBatchRunCriteriaShare

Sharing for InvoiceBatchRunCriteria.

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

