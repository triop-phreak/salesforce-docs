---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28a0097bab457cd74293e4f509f1a7182331d8800228c8e770f50bbd75ea51ef
title: AdvAcctForecastMeasureDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-advacctforecastmeasuredef-tooling-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-advacctforecastmeasuredef-tooling-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30ff6f3cef20009dcba1afddd81a951c33eade663fee9c863a447072ccfcee80
products:
  - Manufacturing
---

# AdvAcctForecastMeasureDef

Represents information about the measures to be displayed in the advanced account forecasts grid for the forecast set. This object is available in API version 57.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AdvAccountForecastSetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The forecast set associated with the advanced account forecast metric. This can also reference the `SalesAgreementSettings`. This field is a relationship field.
- **Relationship name**: AdvAccountForecastSet
- **Relationship type**: Lookup
- **Refers to**: AdvAccountForecastSet

### AdvAcctForecastMeasureDefName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the advanced account forecast measure definition.

### AggregationType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of aggregation used for calculating advanced account forecast values.
- **Possible values**:

  - `AVERAGE`
  - `MAXIMUM`
  - `MINIMUM`
  - `SUM`

- **Default value**: `SUM`

### ComputationMethod

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The method used for calculating advanced account forecast values.
- **Possible values**:

  - `CUSTOM`
  - `DATA_PROCESSING_ENGINE_DEFINITION`
  - `FORMULA`

- **Default value**: `DATA_PROCESSING_ENGINE_DEFINITION`

### ForecastDataMeasureName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Field of the facts object used for this measure.

### ForecastMeasureName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name for the measure to show on UI.

### ForecastMeasureType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the measure type used for the generated advanced forecast values.
- **Possible values**:

  - `QUANTITY`
  - `REVENUE`

- **Default value**: `QUANTITY`

### IsAdjustmentTracked

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the adjustments made to the advanced account forecast values for this metric are tracked.
- **Default value**: `false`
