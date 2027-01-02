---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c6b82fe466bf4e7376d3b81fa732d462f9b5bfc68a5c093bb09553551c607fc
title: ProgramRebateTypePayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-programrebatetypepayout.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-programrebatetypepayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5928967ab25d9e283de462f0d8d18b5fa6468c19a55e30ee825ea044d6cfd3a0
products:
  - Sales Cloud
---

# ProgramRebateTypePayout

The payout given to a member for a particular rebate type. For example, volume rebate payout in Jan'19 for ABC enterprises is $560, petrol engine payout for ABC in Jan'19 is $440. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccruedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The accrued amount for the program rebate type payout.

    This is a calculated field.


### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the program rebate type.

### ProgramRebateTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Unique identifier for the program rebate type.

### RebateAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Rebate amount.

    This is a calculated field.


### RebateProgramMemberPayoutId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Unique identifier of the rebate program member payout.

### TotalBenefitQualifierValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Roll-up summary of the Benefit Qualifier Value from the Program Rebate Type Payout Source entity.

    This is a calculated field.


### TotalMeasureValue

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Roll-up summary for the Measure Value field from the Program Rebate Type Payout Source entity.

    This is a calculated field.


### ExternalReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The reference number of an Member Accrual, used in a Data Processing Engine definition.

### CalculatedPayoutAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The rebate amount calculated for the rebate type.

    This field is a calculated field.


### TotalPayoutAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total rebate amount for this rebate type, including all approved rate adjustments.

    This field is a calculated field.


### TotalRateAdjustedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount of adjustments due to rate changes applied to this rebate type payout.

    This field is a calculated field.


### TotalPriorPeriodAdjAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount of adjustments carried over from a previous payout period to be applied to this payout.

    This field is a calculated field.


