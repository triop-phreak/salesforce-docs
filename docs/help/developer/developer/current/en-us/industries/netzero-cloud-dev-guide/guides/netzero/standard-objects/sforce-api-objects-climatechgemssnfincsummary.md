---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e19331049a16c071f7eddc5376720aee38f6f38fad0ae31dd4d236cd57f461b2
title: ClimateChgEmssnFincSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-climatechgemssnfincsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-climatechgemssnfincsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1ed832e7953f03f69326a283b287bb7f55c3d336fb473c53e435006f038bab2
products:
  - Net Zero
---

# ClimateChgEmssnFincSummary

Represents the emissions and financial information that a company discloses as part of ESRS E1 - Climate change. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the company's sustainability information that it needs to disclose as part of ESRS E1 - Climate change.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identifier of the reporting period. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Refers To**: DisclsReportingPeriod

### E1BgnCo2EmssnBiomassNotScp2Ghg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The biogenic emissions of CO2 from combustion or bio-degradation of biomass not included in Scope 2 GHG emissions.

### E1BgnEmssnCo2BiomassNotScp3Ghg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The biogenic emissions of CO2 from combustion or bio-degradation of biomass that occur in value chain not included in Scope 3 GHG emissions.

### E1BiogenicCo2EmssnScp1GhgEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The biogenic emissions of CO2 from the combustion or bio-degradation of biomass not included in Scope 1 GHG emissions.

### E1CnsmpSelfGenNonFuelEnrgy

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The consumption of self-generated non-fuel renewable energy in MWh.

### E1CptlExpClimateTrnstPlan

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The capital expenditure (CapEx) allocated to the action plan for aligning its economic activities with the EU Taxonomy Regulation.

### E1CptlExpCoalRelatedActivities

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The capital expenditure (CapEx) for coal-related activities allocated to the action plan for aligning its economic activities with the EU Taxonomy Regulation.

### E1CptlExpGasRelatedActivities

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The capital expenditure (CapEx) for gas-related activities allocated to the action plan for aligning its economic activities with the EU Taxonomy Regulation.

### E1CptlExpOilRelatedActivities

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The capital expenditure (CapEx) for oil-related activities allocated to the action plan for aligning its economic activities with the EU Taxonomy Regulation.

### E1CrbnPriceMetricTonneGhgEmssn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The carbon price applied for each metric tonne of greenhouse gas emission.

### E1DateAdoptionTransitionPlan

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date of adoption of transition plan for undertakings not having adopted transition plan yet.

### E1DateCrbnCrValChnPlnCanceled

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when carbon credits outside value chain are planned to be cancelled.

### E1FuelCnsmpRenewableSrcBiomass

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fuel consumption for renewable sources, including biomass in MWh.

### E1NetRevHighClimateImpcSctr

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from activities in high climate impact sectors, used as the denominator in the calculation of the energy intensity from activities in high climate impact sectors.

### E1NetRevNonHighClimateimpcSctr

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from activities other than high climate impact sectors.

### E1NetRevOthrCalcGhgIntensity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue other than used to calculate GHG intensity.

### E1NetRevenue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue per financial statements.

### E1NetRevenueCalcGhgIntensity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue used to calculate GHG intensity.

### E1OpExpenseClimateTrnstPlan

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The operating expenditure (OpEx) allocated to the action plan for aligning its economic activities with the EU Taxonomy Regulation.

### E1PctCntrEnrgyGnrnScp2Emssn

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of contractual instruments used for sale and purchase of energy bundled with attributes about energy generation in relation to Scope 2 GHG emissions.

### E1PctCntrInstrScope2GhgEmssn

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of contractual instruments, Scope 2 GHG emissions.

### E1PctCntrPurchEnrgyScp2Emssn

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of contractual instruments used for sale and purchase of unbundled energy attribute claims in relation to Scope 2 GHG emissions.

### E1PctCrbnCrProjEuropeanUnion

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of carbon credits issued from projects in European Union.

### E1PctCrbnCrQualCoresAdjustment

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of carbon credits that qualifies as corresponding adjustment.

### E1PctGhgScp3CalcPrimaryData

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of GHG Scope 3 calculated using primary data.

### E1PctMktBsdScp2GhgEmssnElectr

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of market-based Scope 2 GHG emissions linked to purchased electricity bundled with instruments.

### E1PctScp1GhgEmssnIntrCrbnPrc

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of gross Scope 1 greenhouse gas emissions covered by internal carbon pricing scheme.

### E1PctScp1GhgEmssnRegltTrdSchm

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of Scope 1 GHG emissions from regulated emission trading schemes.

### E1PctScp2GhgEmssnIntrCrbnPrc

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of gross Scope 2 greenhouse gas emissions covered by internal carbon pricing scheme.

### E1PctScp3GhgEmssnIntrCrbnPrc

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of gross Scope 3 greenhouse gas emissions covered by internal carbon pricing scheme.

### E1Sbm3DateResilienceAnlys

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date of when resilience analysis has been conducted.

### E1TotEnrgyCnsmpHighImpcSctr

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total energy consumption from activities in high climate impact sectors in MWh.

### Gov3PctRemunLnkClimateCsdn

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The Percentage of remuneration recognised that is linked to climate related considerations.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Refers To**: Account

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ClimateChgEmssnFincSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [ClimateChgEmssnFincSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ClimateChgEmssnFincSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ClimateChgEmssnFincSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

