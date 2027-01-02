---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18618f6d6383436a32510ee27c34c878f9a06a3d24cccf6f2a44607e66c60b61
title: CrbnCreditAllocItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-crbncreditallocitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-crbncreditallocitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b0b9044db9e600953b196412fd55bdd6889966675e70c5430309ad96fec564
products:
  - Salesforce Platform
---

# CrbnCreditAllocItem

Represents information about carbon credit allocation and emissions related to each emission activity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CrbnCreditAllocItem in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CrbnCreditAllocId`|Carbon Credit Allocation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionsActivityId`|Emissions Activity ID|reference| |18| | |
|`Id`|Carbon Credit Allocation Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetEmssnInTco2e`|Net Emissions (tCO2e)|double| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCrbnCrAllocInTco2e`|Total Carbon Credits Allocated (tCO2e)|double| | |18|2|
|`TotalEmssnInTco2e`|Total Emissions (tCO2e)|double| | |18|2|

## CrbnCreditAllocItemFeed

Feed tracking for CrbnCreditAllocItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link Url|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## CrbnCreditAllocItemHistory

History for tracked fields of CrbnCreditAllocItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CrbnCreditAllocItemId`|Carbon Credit Allocation Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Carbon Credit Allocation Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

