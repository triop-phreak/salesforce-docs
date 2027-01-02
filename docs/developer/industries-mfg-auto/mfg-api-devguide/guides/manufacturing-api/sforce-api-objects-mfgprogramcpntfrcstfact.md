---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0e8ecfe31c68b46faedd28ee1338f58ac225aba219991678e6095c11d7cd26a
title: MfgProgramCpntFrcstFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-mfgprogramcpntfrcstfact.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramcpntfrcstfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbb00799ae298b886375d9f4a72cbe5005d0cb5ed161b499bd8a88ca27757f02
products:
  - Manufacturing
---

# MfgProgramCpntFrcstFact

Represents information about the generated manufacturing program component forecast records. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustedForecastedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The adjusted value of the forecasted quantity.

### AdjustedForecastedRevenue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The adjusted value of the forecasted revenue.

### AdvAcctForecastSetUseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The advanced account forecast set context associated with the manufacturing program component forecast fact record.

    This is a relationship field.

-   **Relationship Name**: AdvAcctForecastSetUse
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastSetUse

### CostUnitOfMeasurementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

    This is a relationship field.

-   **Relationship Name**: CostUnitOfMeasurement
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### ExpectedProfitPerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected profit per unit from the product variant component.

### ExpectedProfitPercent

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected profit from the product variant component in percent.

### ExternalReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The external identifier for the manufacturing program component forecast fact record.

### ForecastedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted quantity of the product variant component that’s calculated by multiplying the forecasted quantity of the associated manufacturing program with the number of component units per product variant unit.

### ForecastedRevenue

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted revenue from the product variant component.

### ManufacturingProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manufacturing program associated with the manufacturing program product variant component forecast fact record.

    This is a relationship field.

-   **Relationship Name**: ManufacturingProgram
-   **Relationship Type**: Lookup
-   **Refers To**: ManufacturingProgram

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Manufacturing Program Component Forecast Fact record.

### PeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The period associated with the manufacturing program product variant component forecast fact record.

    This is a relationship field.

-   **Relationship Name**: Period
-   **Relationship Type**: Lookup
-   **Refers To**: Period

### PeriodStartDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The start date of the period for which the manufacturing program component forecast fact records are generated.

### ProductComponentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The component of the product variant that’s associated with the manufacturing program product variant component forecast fact record.

    This is a relationship field.

-   **Relationship Name**: ProductComponent
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manufacturing program product associated with the manufacturing program product component forecast fact record.

    This is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductionLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The production location of the account.

    This is a relationship field.

-   **Relationship Name**: ProductionLocation
-   **Relationship Type**: Lookup
-   **Refers To**: Location

### ProductionModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The model associated with the manufacturing program component forecast fact record.

    This is a relationship field.

-   **Relationship Name**: ProductionModel
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### SellingPricePerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The selling price of a unit of the product variant component.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the manufacturing program product variant component forecast fact record.
-   **Default value**: `Inactive`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### TotalCostPerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total cost of a unit of the product variant component that's calculated by adding the total fixed cost per unit and the variable cost per unit.

### TotalFixedCostPerUnit

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total fixed cost of a unit of the product variant component.

### VariableCostPerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The variable cost of a unit of the product variant component.

