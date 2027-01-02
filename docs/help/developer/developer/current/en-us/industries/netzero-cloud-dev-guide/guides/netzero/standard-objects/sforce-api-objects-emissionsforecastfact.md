---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ed958e2927e20aba7cf74e89b5a1e2344aec11173aceae91a1500bbc8585dd1
title: EmissionsForecastFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-emissionsforecastfact.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emissionsforecastfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0532e05da122eeeccea1f318172f82d7075665d460e1e1a9dffa808cd2bc2e2
products:
  - Net Zero
---

# EmissionsForecastFact

Represents information about the time periods, measures, and dimensions used to forecast the emissions of a company. The emissions forecast of the company is generated based on its business measures such as revenue or employee count, and the actual emissions data from previous years. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account for which the emissions are being forecasted. This is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ActualEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual emissions for the emissions activity in the specified forecasting year. This value is from the annual emissions inventory record and is based on the activity source type. For example, if the source of the emissions activity is business travel, the emissions from business travel value in the annual emissions inventory record is used.

### ActualEmissionsIntensity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The ratio of actual emissions of an emissions activity to the value of the underlying forecasting measure, such as revenue, number of employees, or office space.

### ActualEnergyConsumption

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual energy consumption for commercial buildings or data centers generating scope 2 emissions. This value is the total energy consumption value in the annual emissions inventory record. The appropriate value is determined based on whether the emissions activity is related to commercial buildings or data centers.

### ActualLocationBasedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual location-based emissions from electricity-related emissions activity in the forecasting year. This value is the total scope 2 location-based emissions value in the annual emissions inventory record. The appropriate value is determined based on whether the emissions activity is related to commercial buildings or data centers.

### ActualMarketBasedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual market-based emissions from electricity-related emissions activity in the forecasting year. This value is the total scope 2 market-based emissions value in the annual emissions inventory record. The appropriate value is determined based on whether the emissions activity is related to commercial buildings or data centers.

### ActualRenewableEnergyCnsmpPct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The consumption percentage of electricity generated from renewable energy by commercial buildings and data centers generating scope 2 emissions. This value is the total renewable energy consumption value in the annual emissions inventory record. The appropriate value is determined based on whether the emissions activity is related to commercial buildings or data centers.

### AdvAcctForecastSetPartnerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The advanced account forecast set partner record that associates a partner with a forecast set. This value is required to view the forecasting grid. This is a relationship field.
-   **Relationship Name**: AdvAcctForecastSetPartner
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastSetPartner

### CarbonCreditCost

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted cost of the carbon credits in USD per tCO2e.

### EmissionsActivityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The emissions activity record for which the emissions are being forecasted. This is a relationship field.
-   **Relationship Name**: EmissionsActivity
-   **Relationship Type**: Lookup
-   **Refers To**: EmissionsActivity

### FinalForecastedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The final forecasted emissions value is calculated by deducting the planned internal and external emissions reductions from the forecasted emissions. If a forecasted emissions override is specified, the override becomes the final forecasted emissions.

### ForcstEmssnIntensityRdctnPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted percentage of emissions intensity reduction for the emissions activity of the previous year. This value is required to reduce emissions. For example, as the revenue increases, this intensity reduction percentage ensures that the forecasted emissions don't increase.

### ForcstRenewableEnergyCnsmpPct

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted consumption percentage of electricity generated from renewable energy that overrides the target renewable energy consumption percentage.

### ForecastedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted emissions for the specified emissions activity in the forecasting year that’s calculated based on the forecasting measures and emissions activity.

### ForecastedEmissionsIntensity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted emissions intensity that’s calculated by dividing the emissions intensity for the emissions activity by the forecasting metric.

### ForecastedEmissionsOverride

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The emissions value that overrides the forecasted emissions value.

### ForecastedEnergyConsumption

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted energy consumption for the year.

### ForecastedLocationBasedEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted location-based emissions from the electricity consumed for the year.

### ForecastedMarketBasedEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted market-based emissions from the electricity consumed for the year.

### Headcount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of employees and contractors of the company by year.

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record is locked or not.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates if the record can be edited or not.
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the record.

### NetEmissionsForecast

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted value of the emissions that must be reduced after accounting for the planned carbon offsets for a year.

### OtherApplnForecastedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The emissions value that’s forecasted by an application other than Sustainability Cloud. This value can be added in Sustainability Cloud through an automated process or by manual entry. Users can refer to this value when generating forecasts in Sustainability Cloud.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The period for which the forecasting data is created. This period is typically a year for Sustainability Cloud. This is a relationship field.
-   **Relationship Name**: Period
-   **Relationship Type**: Lookup
-   **Refers To**: Period

### PlannedCarbonCredits

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The carbon credits that have been planned to be allocated for an emissions activity for a year.

### PlannedCarbonCreditsInvst

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cost incurred to invest in the carbon credits that are planned for the future.

### PlnOperationalEmissionsRdctn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The planned reduction of emissions from the operational initiatives of the annual emissions activity.

### PlnSupplierEmissionsRdctn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The planned reduction of emissions from the supplier initiatives of the annual emissions activity.

### ProcurementSpend

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount spent on procurement of material and services from suppliers.

### RequiredCarbonCredits

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The carbon credits that are required to meet target compensated emissions. This value is the difference between the valid forecasted emissions and the target compensated emissions.

### RequiredCarbonCreditsInvst

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cost incurred to invest in the carbon credits that are required for the future.

### Revenue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The revenue of the company by year.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the combination of forecast year, measure, account, and emissions activity record.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### TargetCompensatedEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The target emissions value for the specified emissions activity in the forecasting year. This value is from the annual emissions reduction target record when the target type is Net Zero Emissions.

### TargetEmissions

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The target emissions for the specified emissions activity in the forecasting year. This value is from the annual emissions reduction target record when the target type is Emissions Reduction.

### TargetRenewableEnergyPct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of target renewable energy consumption for electricity. This value is from the annual emissions reduction target record when the target type is Renewable Energy Consumption.

### TotalFloorArea

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total floor area occupied by the company.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [EmissionsForecastFactFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EmissionsForecastFactHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EmissionsForecastFactShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

