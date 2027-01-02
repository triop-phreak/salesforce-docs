---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2c0b41fa06690332093fb42ad57969f0fd0b3160e9566ed83f6d0b9ad697882
title: StnryAssetWaterFtprnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stnryassetwaterftprnt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stnryassetwaterftprnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 768a01077cf01e6b0a85d9a29ada4c474da88400705fdd47efa7c48c6d6d6c65
products:
  - Salesforce Platform
---

# StnryAssetWaterFtprnt

Represents information about the total volume of water from the water activities, such as withdrawal, consumption, or discharge that are related to the stationary assets.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see StnryAssetWaterFtprnt in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CnsmpIntsVariancePct`|Consumption Intensity Variance Percentage|percent| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DchgIntsVariancePct`|Discharge Intensity Variance Percentage|percent| | |18|2|
|`EmployeeCnsmpIntsInM3`|Employee Consumption Intensity (m3/employee)|double| | |18|4|
|`EmployeeCount`|Employee Count|double| | |18|2|
|`EmployeeDchgIntsInM3`|Employee Discharge Intensity (m3/employee)|double| | |18|4|
|`EmployeeWdrwIntsInM3`|Employee Withdrawal Intensity (m3/employee)|double| | |18|4|
|`EndDate`|End Date|date| | | | |
|`ExtremeStressCnsmpPct`|Extreme Stress Consumption Percentage|percent| | |18|2|
|`ExtremeStressWdrwPct`|Extreme Stress Withdrawal Percentage|percent| | |18|2|
|`FlAreaCnsmpIntsInM3M2`|Floor Area Consumption Intensity (m3/m2)|double| | |18|4|
|`FlAreaCnsmpIntsInM3Sqft`|Floor Area Consumption Intensity (m3/sqft)|double| | |18|4|
|`FlAreaDchgIntsInM3M2`|Floor Area Discharge Intensity (m3/m2)|double| | |18|4|
|`FlAreaDchgIntsInM3Sqft`|Floor Area Discharge Intensity (m3/sqft)|double| | |18|4|
|`FlAreaWdrwIntsInM3M2`|Floor Area Withdrawal Intensity (m3/m2)|double| | |18|4|
|`FlAreaWdrwIntsInM3Sqft`|Floor Area Withdrawal Intensity (m3/sqft)|double| | |18|4|
|`FootprintStage`|Footprint Stage|picklist| |40| | |
|`HighStressCnsmpPct`|High Stress Consumption Percentage|percent| | |18|2|
|`HighStressWdrwPct`|High Stress Withdrawal Percentage|percent| | |18|2|
|`Id`|Stationary Asset Water Footprint ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OccupiedFloorArea`|Occupied Floor Area|double| | |18|2|
|`OccupiedFloorAreaUnit`|Occupied Floor Area Unit|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreviousYearWaterFtprntId`|Stationary Asset Water Footprint ID|reference| |18| | |
|`ProdtVolumeCnsmpIntsInM3`|Production Volume Consumption Intensity (m3/product)|double| | |18|4|
|`ProdtVolumeDchgIntsInM3`|Production Volume Discharge Intensity (m3/product)|double| | |18|4|
|`ProdtVolumeWdrwIntsInM3`|Production Volume Withdrawal Intensity (m3/product)|double| | |18|4|
|`ReportingYear`|Reporting Year|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalConsumptionInMl`|Total Consumption (Ml)|double| | |18|4|
|`TotalCost`|Total Cost|currency| | |12|2|
|`TotalDischargeInMl`|Total Discharge (Ml)|double| | |18|4|
|`TotalFloorArea`|Total Floor Area|double| | |18|2|
|`TotalFloorAreaUnit`|Total Floor Area Unit|picklist| |255| | |
|`TotalStorageInMl`|Total Storage (Ml)|double| | |18|4|
|`TotalUnitsManufactured`|Total Units Manufactured|double| | |18|2|
|`TotalWithdrawalInMl`|Total Withdrawal (Ml)|double| | |18|4|
|`WaterInventoryRecCount`|Water Inventory Record Count|double| | |16|0|
|`WdrwIntsVariancePct`|Withdrawal Intensity Variance Percentage|percent| | |18|2|

## StnryAssetWaterFtprntFeed

Feed tracking for StnryAssetWaterFtprnt.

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

## StnryAssetWaterFtprntHistory

History for tracked fields of StnryAssetWaterFtprnt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stationary Asset Water Footprint History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StnryAssetWaterFtprntId`|Stationary Asset Water Footprint ID|reference| |18| | |

## StnryAssetWaterFtprntShare

Sharing for StnryAssetWaterFtprnt.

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

