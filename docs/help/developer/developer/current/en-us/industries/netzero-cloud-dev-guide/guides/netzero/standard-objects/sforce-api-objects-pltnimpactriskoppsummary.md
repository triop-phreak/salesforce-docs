---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32f8208dceb59a5ba9866dfeade9d5f0cab9aa4c33a7eb7785c0b5ede0c43377
title: PltnImpactRiskOppSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-pltnimpactriskoppsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-pltnimpactriskoppsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 954db47fd14dad9db380156225c9fa7ad4627c671fa8acd09ab069e3305c5d9b
products:
  - Net Zero
---

# PltnImpactRiskOppSummary

Represents the pollution impacts, risks, and opportunities that a company discloses as part of ESRS E3 - Water and marine resources. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the company's pollution-related impacts, risks and opportunities disclosed as part of ESRS E1 - Climate change.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identifier of the reporting period. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Refers To**: DisclsReportingPeriod

### E2AmountSbstncCncrnHazardCls

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of substances of concern that are generated or used during production, or procured, broken down by main hazard classes of substances of concern.

### E2AmountSbstncCncrnProcured

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of substances of concern that are generated or used during production or that are procured.

### E2AmtSbstncCncrnEmssnHazardCls

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of concern that leave facilities as emissions by main hazard classes of substances of concern.

### E2AmtSbstncCncrnEmssnPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of substances of concern that leave facilities as emissions, as products, or as part of products or services.

### E2AmtSbstncCncrnPartPrdctHzrd

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of concern that leave facilities as part of products by main hazard classes of substances of concern.

### E2AmtSbstncCncrnPrdctHazardCls

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of concern that leave facilities as products by main hazard classes of substances of concern.

### E2AmtSbstncCncrnSrvcsHazardCls

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of concern that leave facilities as services by main hazard classes of substances of concern.

### E2AmtSbstncHighCncrnEmssnHzrd

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of very high concern that leave facilities as emissions by main hazard classes of substances of concern.

### E2AmtSbstncHighCncrnPartHzrd

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of very high concern that leave facilities as part of products by main hazard classes of substances of concern.

### E2AmtSbstncHighCncrnPrdctHzrd

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of very high concern that leave facilities as products by main hazard classes of substances of concern.

### E2AmtSbstncHighCncrnSrvcsHzrd

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The amount of substances of very high concern that leave facilities as services by main hazard classes of substances of concern.

### E2AntcpFinclEffMaterialRisks

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The anticipated financial effect of material risks and opportunities arising from pollution-related impacts.

### E2CptlExpIncidentsDeposits

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The capital expenditure (CapEx) incurred in conjunction with major incidents and deposits (pollution).

### E2EmissionsAirPollutant

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The emissions to air by pollutant (tCO2e).

### E2EmissionsSoilPollutant

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The emissions to soil by pollutant (tCO2e).

### E2EmissionsWaterPollutant

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The emissions to water by pollutant (tCO2e).

### E2OpExpIncidentsDeposits

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The operating expenditure (OpEx) incurred in conjunction with major incidents and deposits (pollution).

### E2PctEmssnPolutSoilWtrRisk

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of total emissions of pollutants to soil occurring in areas at water risk.

### E2PctEmssnPolutSoilWtrStrss

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of total emissions of pollutants to soil occurring in areas of high-water stress.

### E2PctEmssnPolutWtrAreaWtrRisk

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of total emissions of pollutants to water that occur in areas at water risk.

### E2PctEmssnPolutWtrAreaWtrStrss

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of total emissions of pollutants to water occurring in areas of high-water stress.

### E2PctNetRevSrvcsSbstncCncrn

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from products and services containing substances of concern.

### E2PctNetRevSvcSbstncHighCncrn

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of net revenue from products and services containing substances of very high concern.

### E2PrvsnEnvrPrtcRemediationCost

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The provisions for environmental protection and remediation costs (pollution).

### E2TotSbstncHighCncrnGenHzrdCls

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of substances of very high concern that are generated or used during production or that are procured by main hazard classes of substances of concern.

### E2TotSbstncHighCncrnPrdctHzrd

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of substances of very high concern that leave facilities as emissions, as products, or as part of products or services by main hazard classes of substances of concern.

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

- [PltnImpactRiskOppSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [PltnImpactRiskOppSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [PltnImpactRiskOppSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

