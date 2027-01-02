---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48032e45efcaaaa3eef53f5f6aa224f34bb212e48633550c0803c0e1d60959d0
title: EmissionsForecastFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emissionsforecastfact.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emissionsforecastfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d62fe02b6b9d5786d993cac4b232f5bb16f49b8cab1b0ea33d0168a3efa8ae0b
products:
  - Salesforce Platform
---

# EmissionsForecastFact

Represents information about the time periods, measures, and dimensions used to forecast the emissions of a company. The emissions forecast of the company is generated based on its business measures such as revenue or employee count, and the actual emissions data from previous years.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EmissionsForecastFact in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActualEmissions`|Actual Emissions (tCO2e)|double| | |18|2|
|`ActualEmissionsIntensity`|Actual Emissions Intensity|double| | |18|2|
|`ActualEnergyConsumption`|Actual Energy Consumption (kWh)|double| | |18|2|
|`ActualLocationBasedEmissions`|Actual Location-Based Emissions (tCO2e)|double| | |18|2|
|`ActualMarketBasedEmissions`|Actual Market-Based Emissions (tCO2e)|double| | |18|2|
|`ActualRenewableEnergyCnsmpPct`|Actual Renewable Energy Consumption Percentage|double| | |18|2|
|`AdvAcctForecastSetPartnerId`|Advanced Account Forecast Set Partner ID|reference| |18| | |
|`CarbonCreditCost`|Carbon Credits Cost (USD per tCO2e)|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionsActivityId`|Emissions Activity ID|reference| |18| | |
|`FinalForecastedEmissions`|Final Forecasted Emissions (tCO2e)|double| | |18|2|
|`ForcstEmssnIntensityRdctnPct`|Forecasted Emissions Intensity Reduction Percentage|percent| | |18|2|
|`ForcstRenewableEnergyCnsmpPct`|Forecasted Renewable Energy Consumption Percentage|percent| | |5|2|
|`ForecastedEmissions`|Forecasted Emissions (tCO2e)|double| | |18|2|
|`ForecastedEmissionsIntensity`|Forecasted Emissions Intensity|double| | |18|2|
|`ForecastedEmissionsOverride`|Forecasted Emissions Override (tCO2e)|double| | |18|2|
|`ForecastedEnergyConsumption`|Forecasted Energy Consumption (kWh)|double| | |18|2|
|`ForecastedLocationBasedEmssn`|Forecasted Location-Based Emissions (tCO2e)|double| | |18|2|
|`ForecastedMarketBasedEmssn`|Forecasted Market-Based Emissions (tCO2e)|double| | |18|2|
|`Headcount`|Headcount|double| | |18|2|
|`Id`|Emissions Forecast Fact ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetEmissionsForecast`|Net Emissions Forecast (tCO2e)|double| | |18|2|
|`OtherApplnForecastedEmissions`|Other Application Forecasted Emissions (tCo2e)|double| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`PeriodId`|Period ID|reference| |18| | |
|`PlannedCarbonCredits`|Planned Carbon Credits (tCO2e)|double| | |18|2|
|`PlannedCarbonCreditsInvst`|Planned Carbon Credits Investment|currency| | |18|2|
|`PlnOperationalEmissionsRdctn`|Planned Operational Emissions Reduction (tCO2e)|double| | |18|2|
|`PlnSupplierEmissionsRdctn`|Planned Supplier Emissions Reduction (tCO2e)|double| | |18|2|
|`ProcurementSpend`|Procurement Spend|currency| | |18|2|
|`RequiredCarbonCredits`|Required Carbon Credits (tCO2e)|double| | |18|2|
|`RequiredCarbonCreditsInvst`|Required Carbon Credits Investment|currency| | |18|2|
|`Revenue`|Revenue|currency| | |18|2|
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetCompensatedEmissions`|Target Compensated Emissions (tCO2e)|double| | |18|2|
|`TargetEmissions`|Target Emissions (tCO2e)|double| | |18|2|
|`TargetRenewableEnergyPct`|Target Renewable Energy Percentage|double| | |18|2|
|`TotalFloorArea`|Total Floor Area (sqft)|double| | |18|2|

## EmissionsForecastFactFeed

Feed tracking for EmissionsForecastFact.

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

## EmissionsForecastFactHistory

History for tracked fields of EmissionsForecastFact.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EmissionsForecastFactId`|Emissions Forecast Fact ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Emissions Forecast Fact History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## EmissionsForecastFactShare

Sharing for EmissionsForecastFact.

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

