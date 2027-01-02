---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0341b540c448c8165162695bc588869b1af14a4445b8fcae3d099023cda55bb
title: RentalCarEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rentalcarenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rentalcarenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d05903d42df92baae383d635b687fc9a66400452198ba2dd062c2277ec78c26c
products:
  - Salesforce Platform
---

# RentalCarEnrgyUse

Represents the energy consumption related to rental cars.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RentalCarEnrgyUse in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`Ch4EmissionsInKg`|CH4 Emissions (kg)|double| | |16|6|
|`Co2EmissionsInKg`|CO2 Emissions (kg)|double| | |16|6|
|`CostCenter`|Cost Center|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Distance`|Distance|double| | |18|2|
|`DistanceUnit`|Distance Unit|picklist| |255| | |
|`EndDate`|End Date|date| | | | |
|`FuelEfficiencyInLkm`|Fuel Efficiency (L/100 km)|double| | |18|2|
|`FuelEfficiencyInMpg`|Fuel Efficiency (mpg)|double| | |18|2|
|`FuelType`|Fuel Type|picklist| |255| | |
|`Id`|Rental Car Energy Use ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oEmissionsInKg`|N2O Emissions (kg)|double| | |16|6|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RentalCarCompanyCode`|Rental Car Company Code|string| |100| | |
|`RentalCarCompanyName`|Rental Car Company Name|string| |255| | |
|`RentalCarEmssnFctrId`|Rental Car Emissions Factor ID|reference| |18| | |
|`Scope3CrbnFtprntId`|Scope 3 Carbon Footprint ID|reference| |18| | |
|`Scope3EmissionsInTco2e`|Scope 3 Emissions (tCO2e)|double| | |18|4|
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`Scope3GhgCategory`|Scope 3 GHG Category|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`SuplScope3Emissions`|Supplemental Scope 3 Emissions|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalFuelConsumptionInGal`|Total Fuel Consumption (US Gallons)|double| | |18|2|
|`TotalFuelConsumptionInLiter`|Total Fuel Consumption (Liters)|double| | |18|2|
|`TravelerName`|Traveler Name|string| |255| | |
|`VendorProvidedEmissionsInTco2e`|Vendor-Provided Emissions (tCO2e)|double| | |16|6|

## RentalCarEnrgyUseFeed

Feed tracking for RentalCarEnrgyUse.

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

## RentalCarEnrgyUseHistory

History for tracked fields of RentalCarEnrgyUse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rental Car Energy Use History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RentalCarEnrgyUseId`|Rental Car Energy Use ID|reference| |18| | |

## RentalCarEnrgyUseShare

Sharing for RentalCarEnrgyUse.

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

