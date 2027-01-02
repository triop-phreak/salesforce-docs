---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c869d62bd31cf721a1730307821ea461a3e7581ccecb3850d4b802e982f5511
title: ElectricityEmssnFctrSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-electricityemssnfctrset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-electricityemssnfctrset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f98f3f9ca87a4fcae0526c28f129f1df0039e54aade87642f228d0558d7e9f1f
products:
  - Salesforce Platform
---

# ElectricityEmssnFctrSet

Represents the factors that are used to convert electricity usage into CO₂e, CO₂, CH₄, and N₂O values. This record holds data on the breakdown of sources of electricity by fuel type (grid mixes).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ElectricityEmssnFctrSet in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Ch4EmissionRate`|CH4 Emissions Rate|double| | |18|6|
|`Ch4EmissionRateInTgwh`|CH4 Emissions Rate (tonnes/GWh)|double| | |18|6|
|`Ch4EmissionRateUnit`|CH4 Emissions Rate Unit|picklist| |255| | |
|`City`|City|string| |255| | |
|`Co2EmissionRate`|CO2 Emissions Rate|double| | |18|6|
|`Co2EmissionRateInTmwh`|CO2 Emissions Rate (tonnes/MWh)|double| | |18|6|
|`Co2EmissionRateUnit`|CO2 Emissions Rate Unit|picklist| |255| | |
|`Co2eEmissionRate`|CO2e Emissions Rate|double| | |18|6|
|`Co2eEmissionRateInTmwh`|CO2e Emissions Rate (tonnes/MWh)|double| | |18|6|
|`Co2eEmissionRateUnit`|CO2e Emissions Rate Unit|picklist| |255| | |
|`Country`|Country|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionFactorDataSource`|Emissions Factor Data Source|textarea| |32000| | |
|`EmissionFactorUpdateYear`|Emissions Factor Update Year|picklist| |255| | |
|`EmissionsFactorType`|Emissions Factor Type|picklist| |255| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`GenlConversionFctrRevisionDate`|Emissions Factor Revision Date|date| | | | |
|`GridSubregion`|Grid Subregion|string| |255| | |
|`Id`|Electricity Emissions Factor Set ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocBasedGeothermalMixPct`|Location-Based Geothermal Mix Percentage|percent| | |18|2|
|`LocBasedOtherFossilFuelMixPct`|Location-Based Other Fossil Fuel Mix Percentage|percent| | |18|2|
|`LocBasedRenewableEnergyPct`|Location-Based Renewable Energy Percentage|percent| | |18|2|
|`LocBsdRenewableEnrgyNonHydro`|Location-Based Renewable Energy Excluding Hydroelectricity Percentage|percent| | |18|2|
|`LocationBasedBiomassMixPct`|Location-Based Biomass Mix Percentage|percent| | |18|2|
|`LocationBasedCoalMixPct`|Location-Based Coal Mix Percentage|percent| | |18|2|
|`LocationBasedGasMixPct`|Location-Based Gas Mix Percentage|percent| | |18|2|
|`LocationBasedHydroMixPct`|Location-Based Hydroelectricity Mix Percentage|percent| | |18|2|
|`LocationBasedMixPct`|Location-Based Mix Percentage|percent| | |18|2|
|`LocationBasedNuclearMixPct`|Location-Based Nuclear Mix Percentage|percent| | |18|2|
|`LocationBasedOilMixPct`|Location-Based Oil Mix Percentage|percent| | |18|2|
|`LocationBasedOtherFuelMixPct`|Location-Based Other Fuel Mix Percentage|percent| | |18|2|
|`LocationBasedSolarMixPct`|Location-Based Solar Mix Percentage|percent| | |18|2|
|`LocationBasedWindMixPct`|Location-Based Wind Mix Percentage|percent| | |18|2|
|`MarketBasedBiomassMixPct`|Market-Based Biomass Mix Percentage|percent| | |18|2|
|`MarketBasedCoalMixPct`|Market-Based Coal Mix Percentage|percent| | |18|2|
|`MarketBasedGasMixPct`|Market-Based Gas Mix Percentage|percent| | |18|2|
|`MarketBasedHydroMixPct`|Market-Based Hydroelectric Mix Percentage|percent| | |18|2|
|`MarketBasedMixPct`|Market-Based Mix Percentage|percent| | |18|2|
|`MarketBasedNuclearMixPct`|Market-Based Nuclear Mix Percentage|percent| | |18|2|
|`MarketBasedOilMixPct`|Market-Based Oil Mix Percentage|percent| | |18|2|
|`MarketBasedOtherFuelMixPct`|Market-Based Other Fuel Mix Percentage|percent| | |18|2|
|`MarketBasedSolarMixPct`|Market-Based Solar Mix Percentage|percent| | |18|2|
|`MarketBasedWindMixPct`|Market-Based Wind Mix Percentage|percent| | |18|2|
|`MktBasedGeothermalMixPct`|Market-Based Geothermal Mix Percentage|percent| | |18|2|
|`MktBasedOtherFossilFuelMixPct`|Market-Based Other Fossil Fuel Mix Percentage|percent| | |18|2|
|`MktBasedRenewableEnergyPct`|Market-Based Renewable Energy Percentage|percent| | |18|2|
|`MktBsdCo2eEmissionRate`|Market-Based CO2e Emissions Rate|double| | |18|6|
|`MktBsdCo2eEmissionRateInTmwh`|Market-Based CO2e Emissions Rate (tonnes/MWh)|double| | |18|6|
|`MktBsdCo2eEmissionRateUnit`|Market-Based CO2e Emissions Rate Unit|picklist| |255| | |
|`MktBsdRenewableEnrgyNonHydro`|Market-Based Renewable Energy Excluding Hydroelectricity Percentage|percent| | |18|2|
|`N2oEmissionRate`|N2O Emissions Rate|double| | |18|6|
|`N2oEmissionRateInTgwh`|N2O Emissions Rate (tonnes/GWh)|double| | |18|6|
|`N2oEmissionRateUnit`|N2O Emissions Rate Unit|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`OtherEmssnFctrId`|Other Emissions Factor Set ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PostalCodeSet`|Postal Code Set|textarea| |32768| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`State`|State|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ElectricityEmssnFctrSetFeed

Feed tracking for ElectricityEmssnFctrSet.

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

## ElectricityEmssnFctrSetHistory

History for tracked fields of ElectricityEmssnFctrSet.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`ElectricityEmssnFctrSetId`|Electricity Emissions Factor Set ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Electricity Emissions Factor Set History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ElectricityEmssnFctrSetShare

Sharing for ElectricityEmssnFctrSet.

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

