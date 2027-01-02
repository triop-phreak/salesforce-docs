---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29fd17a148f0f259ac25a80f16c2a4188189778bba39422009562af977deb48a
title: StnryAssetEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-stnryassetenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-stnryassetenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3017e83c7728774379a65f4978ce18ac0ba08615abaa2fabff2d08fe8bdd6fe8
products:
  - Salesforce Platform
---

# StnryAssetEnrgyUse

Represents the energy consumption related to stationary assets across multiple fuel types.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see StnryAssetEnrgyUse in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllocatedRenewableEnergyInKwh`|Allocated Renewable Energy Override (kWh)|double| | |18|2|
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`Ch4EmissionsInKg`|CH4 Emissions (kg)|double| | |16|6|
|`Co2EmissionsInKg`|CO2 Emissions (kg)|double| | |16|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataGapFillingMethodName`|Data Gap Filling Method Name|picklist| |255| | |
|`ElectricityEmissionFactorsId`|Electricity Emissions Factor Set ID|reference| |18| | |
|`EndDate`|End Date|date| | | | |
|`FinalEnergyConsumption`|Final Energy Consumption|double| | |18|2|
|`FuelConsumption`|Fuel Consumption|double| | |18|2|
|`FuelConsumptionInGigajoule`|Fuel Consumption (GJ)|double| | |18|4|
|`FuelConsumptionInKwh`|Fuel Consumption (kWh)|double| | |18|4|
|`FuelConsumptionUnit`|Fuel Consumption Unit|picklist| |255| | |
|`FuelConsumptionUnitRefId`|Sustainability Unit of Measure ID|reference| |18| | |
|`FuelType`|Fuel Type|picklist| |255| | |
|`FuelTypeRefId`|Fuel Type ID|reference| |18| | |
|`Id`|Stationary Asset Energy Use ID|id| |18| | |
|`IsCompanyOwnedAsset`|Company-Owned Asset|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPueMonthlyRange`|Power Usage Effectiveness Monthly Range|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`IsSystemGeneratedRecord`|System Generated Record|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocBasedElectrFrBiomassInKwh`|Location-Based Electricity from Biomass (kWh)|double| | |18|4|
|`LocBasedElectrFrNuclearInKwh`|Location-Based Electricity from Nuclear (kWh)|double| | |18|4|
|`LocBasedElectrFrOthrFuelInKwh`|Location-Based Electricity from Other Fuel (kWh)|double| | |18|4|
|`LocBasedElectrFromCoalInKwh`|Location-Based Electricity from Coal (kWh)|double| | |18|4|
|`LocBasedElectrFromGasInKwh`|Location-Based Electricity from Gas (kWh)|double| | |18|4|
|`LocBasedElectrFromHydroInKwh`|Location-Based Electricity from Hydro (kWh)|double| | |18|4|
|`LocBasedElectrFromOilInKwh`|Location-Based Electricity from Oil (kWh)|double| | |18|4|
|`LocBasedElectrFromSolarInKwh`|Location-Based Electricity from Solar (kWh)|double| | |18|4|
|`LocBasedElectrFromWindInKwh`|Location-Based Electricity from Wind (kWh)|double| | |18|4|
|`LocBsdElectrFrGeothermalInKwh`|Location-Based Electricity from Geothermal (kWh)|double| | |18|4|
|`LocBsdElectrFrNonRenewablesKwh`|Location-Based Electricity from Non-Renewables (kWh)|double| | |18|4|
|`LocBsdElectrOthrFossilFuelKwh`|Location-Based Electricity from Other Fossil Fuel (kWh)|double| | |18|4|
|`MktBasedElectrFrBiomassInKwh`|Market-Based Electricity from Biomass (kWh)|double| | |18|4|
|`MktBasedElectrFrNuclearInKwh`|Market-Based Electricity from Nuclear (kWh)|double| | |18|4|
|`MktBasedElectrFromCoalInKwh`|Market-Based Electricity from Coal (kWh)|double| | |18|4|
|`MktBasedElectrFromGasInKwh`|Market-Based Electricity from Gas (kWh)|double| | |18|4|
|`MktBasedElectrFromHydroInKwh`|Market-Based Electricity from Hydro (kWh)|double| | |18|4|
|`MktBasedElectrFromOilInKwh`|Market-Based Electricity from Oil (kWh)|double| | |18|4|
|`MktBasedElectrFromSolarInKwh`|Market-Based Electricity from Solar (kWh)|double| | |18|4|
|`MktBasedElectrFromWindInKwh`|Market-Based Electricity from Wind (kWh)|double| | |18|4|
|`MktBasedElectrOthrFuelInKwh`|Market-Based Electricity from Other Fuel (kWh)|double| | |18|4|
|`MktBsdElectrFrGeothermalInKwh`|Market-Based Electricity from Geothermal (kWh)|double| | |18|4|
|`MktBsdElectrFrNonRenewablesKwh`|Market-Based Electricity from Non-Renewables (kWh)|double| | |18|4|
|`MktBsdElectrOthrFossilFuelKwh`|Market-Based Electricity from Other Fossil Fuel (kWh)|double| | |18|4|
|`N2oEmissionsInKg`|N2O Emissions (kg)|double| | |16|6|
|`Name`|Name|string| |255| | |
|`NormalizedMoElectrCnsmpInKwh`|Normalized Monthly Electricity Consumption (kWh)|double| | |18|2|
|`OccupiedFloorArea`|Occupied Floor Area|double| | |18|0|
|`OccupiedFloorAreaInSqft`|Occupied Floor Area (sqft)|double| | |18|0|
|`OccupiedFloorAreaUnit`|Occupied Floor Area Unit|picklist| |255| | |
|`OtherEmssnFctrId`|Other Emissions Factor Set ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PowerUsageEffectiveness`|Power Usage Effectiveness|double| | |12|2|
|`ProposedEnergyConsumption`|Proposed Energy Consumption|double| | |18|2|
|`RefrigerantEmssnFctrId`|Refrigerant Emissions Factor ID|reference| |18| | |
|`RenewableEnergyType`|Renewable Energy Type Override|picklist| |255| | |
|`Scope1EmissionsInTco2e`|Scope 1 Emissions (tCO2e)|double| | |18|4|
|`Scope2LocBasedEmssnInTco2e`|Scope 2 Location-Based Emissions (tCO2e)|double| | |18|4|
|`Scope2MktBasedEmssnInTco2e`|Scope 2 Market-Based Emissions (tCO2e)|double| | |18|4|
|`Scope3DnstrmEmissionsInTco2e`|Scope 3 Downstream Emissions (tCO2e)|double| | |18|5|
|`Scope3GhgCategory`|Scope 3 GHG Category|picklist| |255| | |
|`Scope3UpstrmEmissionsInTco2e`|Scope 3 Upstream Emissions (tCO2e)|double| | |18|5|
|`StartDate`|Start Date|date| | | | |
|`StnryAssetCrbnFtprntId`|Stationary Asset Carbon Footprint ID|reference| |18| | |
|`StnryAssetEnvrSrcId`|Stationary Asset Environmental Source ID|reference| |18| | |
|`SuplScope1Emissions`|Supplemental Scope 1 Emissions|double| | |18|5|
|`SuplScope2LocationBasedEmssn`|Supplemental Scope 2 Location-Based Emissions|double| | |18|5|
|`SuplScope2MarketBasedEmssn`|Supplemental Scope 2 Market-Based Emissions|double| | |18|5|
|`SuplScope3DnstrmEmissions`|Supplemental Scope 3 Downstream Emissions|double| | |18|5|
|`SuplScope3UpstrmEmissions`|Supplemental Scope 3 Upstream Emissions|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotRnwlEnrgyExclHydroInKwh`|Total Renewable Energy Excluding Hydro (kWh)|double| | |18|4|
|`TotalFloorArea`|Total Floor Area|double| | |18|5|
|`TotalFloorAreaInSqft`|Total Floor Area (sqft)|double| | |18|0|
|`TotalFloorAreaUnit`|Total Floor Area Unit|picklist| |255| | |
|`TotalFuelConsumptionInKwh`|Total Fuel Consumption (kWh)|double| | |18|2|
|`TotalRenewableEnergyInKwh`|Total Renewable Energy (kWh)|double| | |18|4|

## StnryAssetEnrgyUseFeed

Feed tracking for StnryAssetEnrgyUse.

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

## StnryAssetEnrgyUseHistory

History for tracked fields of StnryAssetEnrgyUse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Stationary Asset Energy Use History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`StnryAssetEnrgyUseId`|Stationary Asset Energy Use ID|reference| |18| | |

## StnryAssetEnrgyUseShare

Sharing for StnryAssetEnrgyUse.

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

