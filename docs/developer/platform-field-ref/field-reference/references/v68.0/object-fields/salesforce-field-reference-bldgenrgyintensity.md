---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfa83a0c21cc9199d0130c86e2ce0eb35b9bcdfda7ff8a54fe8c93307deb4522
title: BldgEnrgyIntensity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-bldgenrgyintensity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-bldgenrgyintensity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 244c6b0122094c6ba5e61c6b9e424f06bf86d727bb99fdf8b2bbe2d177610600
products:
  - Salesforce Platform
---

# BldgEnrgyIntensity

Represents the average energy intensity by fuel type across a set of buildings. You can derive this data from published sources. Alternatively, you can do so by using energy use records as the data source and then setting up a window of time with some characteristics of the building size and type.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BldgEnrgyIntensity in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnnualEnergyIntensityInKwhM2`|Annual Energy Intensity (kWh/m2)|double| | |13|3|
|`AnnualEnergyIntensityInKwhSqft`|Annual Energy Intensity (kWh/sqft)|double| | |13|3|
|`AreSysGenEnrgyUseRecIncluded`|System Generated Energy Use Records Included|boolean| | | | |
|`AveragePowerUsageEffectiveness`|Average Power Usage Effectiveness|double| | |11|3|
|`AveragingWindowEndDate`|Averaging Window End Date|date| | | | |
|`AveragingWindowStartDate`|Averaging Window Start Date|date| | | | |
|`BldgEnergyIntensityIdentifier`|Building Energy Intensity ID|textarea| |32000| | |
|`BuildingAssetType`|Building Asset Type|string| |255| | |
|`BuildingSize`|Building Size|string| |255| | |
|`BuildingSizeCategoryId`|Building Size Category ID|reference| |18| | |
|`BusinessRegion`|Business Region|string| |255| | |
|`Country`|Country|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionFactorDataSource`|Emissions Factor Data Source|textarea| |32000| | |
|`EmissionFactorUpdateYear`|Emissions Factor Update Year|string| |4| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Building Energy Intensity ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastCalculatedDate`|Last Calculated Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumBuildingSizeInM2`|Maximum Building Size (m2)|double| | |18|5|
|`MaximumBuildingSizeInSqft`|Maximum Building Size (Sqft)|double| | |18|5|
|`MinimumBuildingSizeInM2`|Minimum Building Size (m2)|double| | |18|5|
|`MinimumBuildingSizeInSqft`|Minimum Building Size (Sqft)|double| | |18|5|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`RegionalDivision`|Regional Division|picklist| |255| | |
|`State`|State|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## BldgEnrgyIntensityFeed

Feed tracking for BldgEnrgyIntensity.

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

## BldgEnrgyIntensityHistory

History for tracked fields of BldgEnrgyIntensity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BldgEnrgyIntensityId`|Building Energy Intensity ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Building Energy Intensity History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BldgEnrgyIntensityShare

Sharing for BldgEnrgyIntensity.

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

