---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad6d69f67c12f04bea31592adda0f47a9e5237907151f192be308f59b50c4692
title: StnryAssetAnnualFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stnryassetannualfact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stnryassetannualfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4336567fa07b742de6a79b7acd15126934bf26f52bcac5dbe6a83b03417139d6
products:
  - Salesforce Platform
---

# StnryAssetAnnualFact

Represents the information about stationary assets and their types, which is used to quantify the related intensity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see StnryAssetAnnualFact in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicableYear`|Applicable Year|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`EmployeeCount`|Employee Count|int|9| | | |
|`Id`|Stationary Asset Annual Fact ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OccupiedFloorArea`|Occupied Floor Area|double| | |18|2|
|`OccupiedFloorAreaUnit`|Occupied Floor Area Unit|picklist| |255| | |
|`Revenue`|Revenue|double| | |18|2|
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalFloorArea`|Total Floor Area|double| | |18|2|
|`TotalFloorAreaUnit`|Total Floor Area Unit|picklist| |255| | |
|`TotalUnitsManufactured`|Total Units Manufactured|double| | |18|2|

## StnryAssetAnnualFactFeed

Feed tracking for StnryAssetAnnualFact.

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

## StnryAssetAnnualFactHistory

History for tracked fields of StnryAssetAnnualFact.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stationary Asset Annual Fact History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StnryAssetAnnualFactId`|Stationary Asset Annual Fact ID|reference| |18| | |

