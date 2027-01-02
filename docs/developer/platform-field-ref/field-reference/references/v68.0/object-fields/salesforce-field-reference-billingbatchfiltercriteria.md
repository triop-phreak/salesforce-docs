---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da60437d61dc0f7f4cf9c738b2b9156c6e2c3b843ccfece6f70a93a49732cbeb
title: BillingBatchFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingbatchfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingbatchfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd2a8dea037df23e2647958c5c3742dc33c86fea752a82c94a093606dd2d268e
products:
  - Salesforce Platform
---

# BillingBatchFilterCriteria

Represents the filter that all eligible billing schedules must satisfy in order to be picked up by an invoice run. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillingBatchFilterCriteria in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchCriteriaId`|Batch Criteria ID|reference| |18| | |
|`BillingBatchFilterCriteriaNumber`|Billing Batch Filter Criteria Number|string| |255| | |
|`ColumnEnum`|Column|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CriteriaFieldType`|Criteria Field Type|picklist| |255| | |
|`CriteriaSequence`|Criteria Sequence|int|9| | | |
|`CustomCriteriaFieldName`|Custom Criteria Field Name|string| |255| | |
|`Id`|Billing Batch Filter Criteria ID|id| |18| | |
|`InvoiceRunMatchingValue`|Invoice Run Matching Value|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ObjectName`|Object|picklist| |255| | |
|`Operation`|Operation|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentRunMatchingValue`|Payment Run Matching Value|picklist| |40| | |
|`StandardCriteriaField`|Standard Criteria Field|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |255| | |

## BillingBatchFilterCriteriaHistory

History for tracked fields of BillingBatchFilterCriteria.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingBatchFilterCriteriaId`|Billing Batch Filter Criteria ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Billing Batch Filter Criteria History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BillingBatchFilterCriteriaShare

Sharing for BillingBatchFilterCriteria.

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

