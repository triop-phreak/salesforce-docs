---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f63aa6a15d19f25b0a40cbd852cd670ec2505a6a834736fdb2ddc96725d7453
title: ClimateChgRiskOppSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-climatechgriskoppsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-climatechgriskoppsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0de25be7e839310f6b9a0f388608039c60c00f8b914916fc5381822a05b91f7
products:
  - Net Zero
---

# ClimateChgRiskOppSummary

Represents the climate-related risks and opportunities that a company discloses as part of ESRS E1 - Climate change. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the company's climate-related risks and opportunities disclosed as part of ESRS E1 - Climate change.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identifier of the reporting period. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Refers To**: DisclsReportingPeriod

### E1AstAcutMtrlPhyRiskClimateChg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of assets at acute material physical risk before considering climate change adaptation actions.

### E1AstChrncMtrlPhyRiskClimate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of assets at chronic material physical risk before considering climate change adaptation actions.

### E1AstMtrlPhyRiskClimateChg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of assets at material physical risk before considering climate change adaptation actions.

### E1AstMtrlTrnstRiskBefMitgAct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of assets at material transition risk before considering climate mitigation actions.

### E1CarrValRealEstAstEnrgyEfcy

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The carrying value of real estate assets by energy efficiency classes.

### E1EstmtAmtPotStrandedAssets

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The estimated monetary amount of potentially stranded assets.

### E1ExpcChgNetRevLowCarbonPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected changes to net revenue from low-carbon products and services or adaptation solutions to which the company has or may have access.

### E1ExpcCostSavClimateChgAdpt

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected cost savings from climate change adaptation actions.

### E1ExpcCostSavClimateChgMitg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected cost savings from climate change mitigation actions.

### E1GhgEmissionCostRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The greenhouse gas (GHG) emission cost rate, used to calculate monetized total GHG emissions and monetized scope 1 and 2 GHG emissions.

### E1LiabMtrlTrnstRisksFinclStmt

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The liabilities from material transition risks that may need to be recognized in financial statements.

### E1NbrEmssnAllowRptPeriod

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of emission allowances stored from the previous allowances at the beginning of the reporting period.

### E1NbrScp1GhgEmssnTrdSchemes

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of scope 1 greenhouse gas (GHG) emissions allowances within regulated emission trading schemes.

### E1NetRevBusActvMtrlPhyRisk

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from business activities at material physical risk.

### E1NetRevBusActvMtrlTranstRisk

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from business activities at material transition risk.

### E1NetRevCoalRelatedActivities

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from customers operating in coal-related activities.

### E1NetRevGasRelatedActivities

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from customers operating in gas-related activities.

### E1NetRevOilRelatedActivities

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The net revenue from customers operating in oil-related activities.

### E1PctAstMtrlPhyRiskClimateChg

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of assets at material physical risk addressed by climate change adaptation actions.

### E1PctAstMtrlRiskBefClimateChg

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of assets at material physical risk before considering climate change adaptation actions.

### E1PctAstMtrlTrnstRiskAddrMitg

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of assets at material transition risk addressed by climate change mitigation actions.

### E1PctAstMtrlTrnstRiskBefMitg

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of assets at material transition risk before considering climate mitigation actions.

### E1PctNetRevBusActvMtrlPhyRisk

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from business activities at material physical risk.

### E1PctNetRevBusMtrlTranstRisk

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from business activities at material transition risk.

### E1PctNetRevCoalRelatedActv

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from customers operating in coal-related activities.

### E1PctNetRevGasRelatedActv

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from customers operating in gas-related activities.

### E1PctNetRevOilRelatedActv

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from customers operating in oil-related activities.

### E1PctStrandedAstMtrlTranstRisk

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of potentially stranded assets at material transition risk.

### E1PotFtrLiabCrbnCrCancFuture

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The potential future liabilities associated with carbon credits planned to be canceled in the near future.

### E1PotMktSizeLowCarbonProducts

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The potential market size of low-carbon products and services or adaptation solutions to which company has or may have access.

### E1TotalAmountRealEstateAssets

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total carrying amount of real estate assets for which energy consumption is based on internal estimates.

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

- [ClimateChgRiskOppSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [ClimateChgRiskOppSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ClimateChgRiskOppSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ClimateChgRiskOppSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

