---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07fc0521ba714fa55db0d138a2eff0c2f84e6e39f7607a667c5ed2ebf0ecbbf5
title: VehicleAssetEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-vehicleassetenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-vehicleassetenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b08d7ebcf705d52972273af2571b7fd45711b08c9a9bdf892ea233fe6a4a1003
products:
  - Salesforce Platform
---

# VehicleAssetEnrgyUse

Represents the fuel consumption related to vehicles.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see VehicleAssetEnrgyUse in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AircraftFuelEconomy`|Aircraft Fuel Economy|double| | |18|2|
|`AircraftFuelEconomyInGph`|Aircraft Fuel Economy (gal/h)|double| | |18|2|
|`AircraftFuelEconomyUnit`|Aircraft Fuel Economy Unit|picklist| |255| | |
|`AircraftType`|Aircraft Type|string| |100| | |
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`Ch4EmissionsInKg`|CH4 Emissions (kg)|double| | |16|6|
|`Co2EmissionsInKg`|CO2 Emissions (kg)|double| | |16|6|
|`CostCenter`|Cost Center|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Distance`|Distance|double| | |18|2|
|`DistanceUnit`|Distance Unit|picklist| |255| | |
|`EndDate`|End Date|date| | | | |
|`FlightDate`|Flight Date|date| | | | |
|`FlightDurationInHours`|Flight Duration (Hours)|double| | |16|1|
|`FuelConsumption`|Fuel Consumption|double| | |18|2|
|`FuelConsumptionUnit`|Fuel Consumption Unit|picklist| |255| | |
|`FuelEfficiency`|Fuel Efficiency|double| | |18|2|
|`FuelEfficiencyInMpg`|Fuel Efficiency (mpg)|double| | |18|2|
|`FuelEfficiencyUnit`|Fuel Efficiency Unit|picklist| |255| | |
|`FuelType`|Fuel Type|picklist| |255| | |
|`Id`|Vehicle Asset Energy Use ID|id| |18| | |
|`IsCompanyOwnedAsset`|Company-Owned Asset|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oEmissionsInKg`|N2O Emissions (kg)|double| | |16|6|
|`Name`|Name|string| |255| | |
|`OtherEmssnFctrId`|Other Emissions Factor Set ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Scope1EmissionsInTco2e`|Scope 1 Emissions (tCO2e)|double| | |18|4|
|`Scope2LocBasedEmssnInTco2e`|Scope 2 Location-Based Emissions (tCO2e)|double| | |18|4|
|`Scope2MktBasedEmssnInTco2e`|Scope 2 Market-Based Emissions (tCO2e)|double| | |18|4|
|`Scope3DnstrmEmissionsInTco2e`|Scope 3 Downstream Emissions (tCO2e)|double| | |18|5|
|`Scope3GhgCategory`|Scope 3 GHG Category|picklist| |255| | |
|`Scope3UpstrmEmissionsInTco2e`|Scope 3 Upstream Emissions (tCO2e)|double| | |18|5|
|`StartDate`|Start Date|date| | | | |
|`SuplScope1Emissions`|Supplemental Scope 1 Emissions|double| | |18|5|
|`SuplScope2LocationBasedEmssn`|Supplemental Scope 2 Location-Based Emissions|double| | |18|5|
|`SuplScope2MarketBasedEmssn`|Supplemental Scope 2 Market-Based Emissions|double| | |18|5|
|`SuplScope3DnstrmEmissions`|Supplemental Scope 3 Downstream Emissions|double| | |18|5|
|`SuplScope3UpstrmEmissions`|Supplemental Scope 3 Upstream Emissions|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalFuelConsumptionInGal`|Total Fuel Consumption (US Gallons)|double| | |18|2|
|`TotalFuelConsumptionInLiter`|Total Fuel Consumption (Liters)|double| | |18|2|
|`VehicleAssetCrbnFtprntId`|Vehicle Asset Carbon Footprint ID|reference| |18| | |
|`VehicleAssetEmssnSrcId`|Vehicle Asset Emissions Source ID|reference| |18| | |

## VehicleAssetEnrgyUseFeed

Feed tracking for VehicleAssetEnrgyUse.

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

## VehicleAssetEnrgyUseHistory

History for tracked fields of VehicleAssetEnrgyUse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Vehicle Asset Energy Use History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`VehicleAssetEnrgyUseId`|Vehicle Asset Energy Use ID|reference| |18| | |

## VehicleAssetEnrgyUseShare

Sharing for VehicleAssetEnrgyUse.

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

