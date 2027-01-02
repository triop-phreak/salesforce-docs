---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f98318216641b0de3bc3df51abeff11bbf18793e693104d978390ce76ed697c9
title: FrgtHaulingEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-frgthaulingenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-frgthaulingenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3bbe88b5caf8d35f63c00e4c93aea9e8e5fba2d167ac09d611aa360d6c7a783
products:
  - Salesforce Platform
---

# FrgtHaulingEnrgyUse

Represents the energy consumption related to freight hauling.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FrgtHaulingEnrgyUse in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`Ch4EmissionsInKg`|CH4 Emissions (kg)|double| | |18|8|
|`Co2EmissionsInKg`|CO2 Emissions (kg)|double| | |18|8|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Distance`|Distance|double| | |18|2|
|`DistanceUnit`|Distance Unit|picklist| |255| | |
|`EndDate`|End Date|date| | | | |
|`FreightHaulingMode`|Freight Hauling Mode|picklist| |40| | |
|`FrgtHaulingEmssnFctrId`|Freight Hauling Emissions Factor ID|reference| |18| | |
|`Id`|Freight Hauling Energy Use ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oEmissionsInKg`|N2O Emissions (kg)|double| | |18|8|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Scope3Category`|Scope 3 Category|picklist| |255| | |
|`Scope3CrbnFtprntId`|Scope 3 Carbon Footprint ID|reference| |18| | |
|`Scope3EmissionsInTco2e`|Scope 3 Emissions (tCO2e)|double| | |18|4|
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SuplScope3Emissions`|Supplemental Scope 3 Emissions|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Weight`|Weight|double| | |18|1|
|`WeightUnit`|Weight Unit|picklist| |255| | |

## FrgtHaulingEnrgyUseFeed

Feed tracking for FrgtHaulingEnrgyUse.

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

## FrgtHaulingEnrgyUseHistory

History for tracked fields of FrgtHaulingEnrgyUse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FrgtHaulingEnrgyUseId`|Freight Hauling Energy Use ID|reference| |18| | |
|`Id`|Freight Hauling Energy Use History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FrgtHaulingEnrgyUseShare

Sharing for FrgtHaulingEnrgyUse.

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

