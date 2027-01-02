---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f5de53c0277caa1d731574dfa47f1919e7f530e6b0c0700a69846d624c8d3b7
title: StnryAssetWaterActvty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stnryassetwateractvty.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stnryassetwateractvty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 983af8a4c9d97428a2e13221d4cc961c204c7b7fd84f12eacda68678d4725403
products:
  - Salesforce Platform
---

# StnryAssetWaterActvty

Represents information about the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see StnryAssetWaterActvty in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivitySourceType`|Activity Source Type|picklist| |255| | |
|`ActivityType`|Activity Type|picklist| |255| | |
|`CostCenter`|Cost Center|string| |255| | |
|`CostPerUnit`|Cost Per Unit (Cost/m3)|currency| | |10|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataGapFillingMethodName`|Data Gap Filling Method Name|picklist| |255| | |
|`Description`|Description|textarea| |32000| | |
|`EndDate`|End Date|date| | | | |
|`EnvironmentalRiskId`|Environmental Risk ID|reference| |18| | |
|`FinalWaterQuantity`|Final Water Quantity|double| | |18|2|
|`Id`|Stationary Asset Water Activity ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`IsSystemGeneratedRecord`|System Generated Record|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProposedWaterQuantity`|Proposed Water Quantity|double| | |18|2|
|`Quantity`|Quantity|double| | |15|5|
|`QuantityInM3`|Quantity (m3)|double| | |15|5|
|`QuantityUnit`|Quantity Unit|picklist| |255| | |
|`ServiceProviderId`|Supplier ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`StnryAssetWaterFtprntId`|Stationary Asset Water Footprint ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCost`|Total Cost|currency| | |12|2|
|`TreatmentType`|Treatment Type|picklist| |255| | |
|`WaterFtprntReportDate`|Water Footprint Report Date|date| | | | |

## StnryAssetWaterActvtyFeed

Feed tracking for StnryAssetWaterActvty.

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

## StnryAssetWaterActvtyHistory

History for tracked fields of StnryAssetWaterActvty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stationary Asset Water Activity History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StnryAssetWaterActvtyId`|Stationary Asset Water Activity ID|reference| |18| | |

## StnryAssetWaterActvtyShare

Sharing for StnryAssetWaterActvty.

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

