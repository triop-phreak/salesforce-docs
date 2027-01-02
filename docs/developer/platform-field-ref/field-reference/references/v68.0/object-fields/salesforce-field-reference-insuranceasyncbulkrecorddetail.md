---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8a7a3daf637dade15a89e03babe7b1bac5599eb44dab80a2e633da74a4115f8
title: InsuranceAsyncBulkRecordDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insuranceasyncbulkrecorddetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insuranceasyncbulkrecorddetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c74b152484df47e4c052e7f8ebfa3d4bc70ab13a66a4e70d3fffad52592e529d
products:
  - Salesforce Platform
---

# InsuranceAsyncBulkRecordDetail

This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsuranceAsyncBulkRecordDetail in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInformation`|Additional Information|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Insurance Async Bulk Record Detail ID|id| |18| | |
|`InsuranceAsyncBulkRequestItemId`|Insurance Async Bulk Request Item ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ReferenceRecordId`|ReferenceRecord ID|reference| |18| | |
|`SequenceNumber`|Sequence Number|int|9| | | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`Status`|Record Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## InsuranceAsyncBulkRecordDetailHistory

History for tracked fields of InsuranceAsyncBulkRecordDetail.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Async Bulk Record Detail History ID|id| |18| | |
|`InsuranceAsyncBulkRecordDetailId`|Insurance Async Bulk Record Detail ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

