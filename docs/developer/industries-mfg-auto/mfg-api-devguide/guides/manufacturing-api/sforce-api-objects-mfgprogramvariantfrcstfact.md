---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f654e41bbb43a675a99f5d566fb74222b5a6125d5b2d8de8dfbc2dc86026a175
title: MfgProgramVariantFrcstFact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-mfgprogramvariantfrcstfact.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgprogramvariantfrcstfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 137e46e0b1d8b340d5c391f900eb6cb84dabcd197f18b03bbfa0a36380d3004c
products:
  - Manufacturing
---

# MfgProgramVariantFrcstFact

Represents information about the generated manufacturing program product variant forecast records. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustedForecastedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The adjusted value of the forecasted quantity.

### AdvAcctForecastSetUseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The advanced account forecast set context associated with the manufacturing program variant forecast fact record.

    This is a relationship field.

-   **Relationship Name**: AdvAcctForecastSetUse
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAcctForecastSetUse

### ExternalReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The external identifier for the manufacturing program variant forecast fact record.

### ForecastedQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The forecasted quantity of the product variant that’s calculated by multiplying the forecasted quantity of the associated manufacturing program with the variant’s market share percentage.

### ManufacturingProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manufacturing program associated with the manufacturing program product variant forecast fact record.

    This is a relationship field.

-   **Relationship Name**: ManufacturingProgram
-   **Relationship Type**: Lookup
-   **Refers To**: ManufacturingProgram

### MarketSharePercent

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The market share of the total number of variant product units in percent.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the manufacturing program variant forecast fact record.

### PeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The calendar period associated with the manufacturing program product variant forecast fact record.

    This is a relationship field.

-   **Relationship Name**: Period
-   **Relationship Type**: Lookup
-   **Refers To**: Period

### PeriodStartDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The start date of the period for which the manufacturing program product variant forecast fact records are generated.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product variant associated with the manufacturing program product variant forecast fact record.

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
-   **Description**: The model associated with the manufacturing program variant forecast fact record.

    This is a relationship field.

-   **Relationship Name**: ProductionModel
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the manufacturing program product variant forecast fact record.
-   **Default value**: `Inactive`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

