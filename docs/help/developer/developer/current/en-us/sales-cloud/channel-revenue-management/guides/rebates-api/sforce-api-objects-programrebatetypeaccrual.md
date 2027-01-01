---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9843b5839d57a3d4a6b939250c98dc1e97127f8ff60b9ef7d067c0e7e26ee11
title: ProgramRebateTypeAccrual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetypeaccrual.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetypeaccrual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 713409a634d8a2c33eb4d698bb1dfe48b119d9b318c45fad92b9e99e67e59a4f
products:
  - Sales Cloud
---

# ProgramRebateTypeAccrual

Stores aggregated accrual amounts, prior period adjustments and rate adjustments for each rebate type, rolled up from the accrual source records. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalculatedAccruedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The base calculated total of the accrual before any retroactive system adjustments like tier or rate changes are applied.

    This field is a calculated field.


### ProgramRebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program rebate type associated with this accrual record.

    This field is a relationship field.

-   **Relationship Name**: ProgramRebateType
-   **Refers To**: ProgramRebateType

### ProgramRebateTypePayoutId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The program rebate type payout associated with this record. This is populated only for rebate types that calculate both payouts and accruals.

    This field is a relationship field.

-   **Relationship Name**: ProgramRebateTypePayout
-   **Refers To**: ProgramRebateTypePayout

### RebateProgramMemberAccrualId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program member associated with this accrual record. Identifies the participant for whom the rebate accrual is calculated.

    This field is a relationship field.

-   **Relationship Name**: RebateProgramMemberAccrual
-   **Relationship Type**: Master-detail
-   **Refers To**: RebateProgramMemberAccrual (the master object)

### TotalAccruedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The final total accrued amount calculated by the system. This value represents the sum of the calculated accrued amount and all system-level adjustments.

    This field is a calculated field.


### TotalBenefitQualifierValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total benefit qualifier value associated with this rebate type accrual.

    This field is a calculated field.


### TotalMeasureValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total measure value considered in the accrual calculation for this rebate type.

    This field is a calculated field.


### TotalPriorPeriodAdjAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount of system-calculated adjustments from a prior period applied to this accrual record.

    This field is a calculated field.


### TotalRateAdjAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount of adjustments due to rate changes applied to this accrual record.

    This field is a calculated field.


