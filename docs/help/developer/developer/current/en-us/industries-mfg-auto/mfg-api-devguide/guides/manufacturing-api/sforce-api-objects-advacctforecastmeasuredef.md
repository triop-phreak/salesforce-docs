---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6db770181203e86b48e066f800dce93fd4c2ddf24447f543ff63fa41da093a9
title: AdvAcctForecastMeasureDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastmeasuredef.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastmeasuredef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6964459c35cb3e7d1377476ba40d2aca5dd85ac6df6a092b8099a94b7b4c525
products:
  - Manufacturing
---

# AdvAcctForecastMeasureDef

Represents information about the measures to be displayed in the advanced account forecasts grid for the forecast set. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AdvAccountForecastSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The forecast set associated with the advanced account forecast metric.

    This is a relationship field.

-   **Relationship Name**: AdvAccountForecastSet
-   **Relationship Type**: Lookup
-   **Refers To**: AdvAccountForecastSet

### AdvAcctForecastMeasureDefName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name for the measure.

### AggregationType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of aggregation used for calculating advanced account forecast values.
-   **Default value**: `SUM`
-   **Possible values**:

    -   `AVERAGE`—Average
    -   `MAXIMUM`—Maximum
    -   `MINIMUM`—Minimum
    -   `SUM`—Sum

### ComputationMethod

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The method used for calculating advanced account forecast values.
-   **Default value**: `Batch Process`
-   **Possible values**:

    -   `CUSTOM`—User-Editable
    -   `DATA_PROCESSING_ENGINE_DEFINITION`—Batch Process
    -   `FORMULA`—Forecast Formula

### ForecastDataMeasureName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Field of the facts object used for this measure.

### ForecastMeasureName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name for the measure to show on UI.

### ForecastMeasureType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the measure type used for the generated advanced forecast values.
-   **Default value**: `QUANTITY`
-   **Possible values**:

    -   `QUANTITY`—Quantity
    -   `REVENUE`—Revenue

### IsAdjustmentTracked

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the adjustments made to the advanced account forecast values for this metric are tracked.
-   **Default value**: `false`

