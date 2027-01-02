---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b5712c6c26afd3ff89d0546b99a4f08f28dd8360cccdb6048c011c3a65e2533
title: StnryAssetWtrFtprntItm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stnryassetwtrftprntitm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stnryassetwtrftprntitm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7513bc0dde44b4e8cb98d5bdd7bdc791e03edb61a31ec409e35ebf38f003f165
products:
  - Salesforce Platform
---

# StnryAssetWtrFtprntItm

Represents information about the total volume of water from each water activity, such as withdrawal, consumption, or discharge related to the stationary assets. Each water activity is a child record of the stationary asset water footprint object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see StnryAssetWtrFtprntItm in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivitySourceType`|Activity Source Type|picklist| |255| | |
|`ActivityType`|Activity Type|picklist| |255| | |
|`BaselineWaterStress`|Baseline Water Stress|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Stationary Asset Water Footprint Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentWaterFootprintId`|Stationary Asset Water Footprint ID|reference| |18| | |
|`PrevYearWtrFtprntItemId`|Stationary Asset Water Footprint Item ID|reference| |18| | |
|`QuantityInMl`|Quantity (Ml)|double| | |14|4|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCost`|Total Cost|currency| | |12|2|
|`TreatmentType`|Treatment Type|picklist| |255| | |
|`WaterActivityPct`|Water Activity Percentage|percent| | |10|2|

## StnryAssetWtrFtprntItmFeed

Feed tracking for StnryAssetWtrFtprntItm.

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

## StnryAssetWtrFtprntItmHistory

History for tracked fields of StnryAssetWtrFtprntItm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stationary Asset Water Footprint Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StnryAssetWtrFtprntItmId`|Stationary Asset Water Footprint Item ID|reference| |18| | |

