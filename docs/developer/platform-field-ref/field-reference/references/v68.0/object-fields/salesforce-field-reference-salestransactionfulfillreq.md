---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38f8842a9ac2442ddd9c660b865392b849fe19a943f5b2b93a4d35429361e226
title: SalesTransactionFulfillReq
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salestransactionfulfillreq.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salestransactionfulfillreq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 069320121b04350fc2b1289ddff3b771b4816eee6c6fd7e0eb407495dd898794
products:
  - Salesforce Platform
---

# SalesTransactionFulfillReq

Represents the statuses of all the sub-orders that belong to the selected commercial or technical product. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SalesTransactionFulfillReq in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetizationStatus`|Assetization Status|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DecompositionStatus`|Decomposition Status|picklist| |255| | |
|`Id`|Sales Transaction Fulfillment Request Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrchestrationGroupKey`|Orchestration Group Key|string| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PlanCompositionStatus`|Plan Composition Status|picklist| |255| | |
|`PlanExecutionStatus`|Plan Execution Status|string| |40| | |
|`PlanId`|Fulfillment Plan ID|reference| |18| | |
|`PreviousRequestId`|Previous Request ID|reference| |18| | |
|`ReferenceObjectId`|Reference Object ID|reference| |18| | |
|`ReferenceObjectIdentifier`|Reference Object Identifier|string| |18| | |
|`SalesTransactionType`|Sales Transaction Type|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## SalesTransactionFulfillReqShare

Sharing for SalesTransactionFulfillReq.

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

