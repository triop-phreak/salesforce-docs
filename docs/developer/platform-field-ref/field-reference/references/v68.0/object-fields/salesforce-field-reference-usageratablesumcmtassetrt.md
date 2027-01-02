---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d0992722f1aaeac868a423d8fbdad4dd0e8b6f132e9bbdad7b01de82fa8e461
title: UsageRatableSumCmtAssetRt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-usageratablesumcmtassetrt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-usageratablesumcmtassetrt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9293356fc3ea9be86d6e9e375f099113c2a92dcb2dddf2a69113b6e0e3121261
products:
  - Salesforce Platform
---

# UsageRatableSumCmtAssetRt

Represents the rate that’s calculated and applicable for the usage resource associated with the commitment assets related to an anchor. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see UsageRatableSumCmtAssetRt in the *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommitmentAssetId`|Asset ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|picklist| |255| | |
|`ErrorDescription`|Error Description|string| |255| | |
|`Id`|Usage Ratable Sum Cmt Asset Rate ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetUnitRate`|Net Unit Rate|double| | |18|6|
|`RatingDecisionDateTime`|Rating Decision Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageRatableSummaryId`|Usage Ratable Summary ID|reference| |18| | |

## UsageRatableSumCmtAssetRtHistory

History for tracked fields of UsageRatableSumCmtAssetRt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Usage Ratable Sum Cmt Asset Rate History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`UsageRatableSumCmtAssetRtId`|Usage Ratable Sum Cmt Asset Rate ID|reference| |18| | |

