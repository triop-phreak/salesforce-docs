---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfbc881dc7508541a17a63944055bf2993b3910d26b7777b7fce947ba9a2720d
title: ForecastingColumnDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingcolumndefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcolumndefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23c46fa475c259215674c31ed6868f5e4520f67fde6872b897c166d9d23aeefe
products:
  - Salesforce Platform
---
# ForecastingColumnDefinition

Represents a custom calculated column or a custom reference data column in a forecast type.

For a custom calculated column, a `Formula` field value is required. For a custom reference data column, a `ReferenceField` field value is required.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer (API) name of the custom calculated column or custom reference data column.

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast type. This field is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### Formula

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required for custom calculated columns. The formula for the custom calculated column. Use API column names in your formula (such as ForecastAmount0), not column header names (such as Closed or Closed Only). For details on API column names, operators, and functions to use in formulas, see ForecastingColumnDefinition Formula Field Details.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the custom calculated column or custom reference data column.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this object, which displays in Setup and in the column header on the forecasts page. The label is in the default language locale for the organization. If there’s no default language locale, the label is in en_US.

### ReferenceField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Required for custom reference data columns. The number or currency custom field from the ForecastingCustomData object. For example, `ForecastingCustomData.Realized_Revenue__c`. Data from this field appears in a column in the forecasts summary.

### ResultField

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The field name to represent the custom calculated column or custom reference data column result. Possible values are:

**Custom Calculated Column Result**

- CalculatedAmount0 or CalculatedQuantity0
- CalculatedAmount1 or CalculatedQuantity1
- CalculatedAmount2 or CalculatedQuantity2
- CalculatedAmount3 or CalculatedQuantity3
- CalculatedAmount4 or CalculatedQuantity4

If the formula’s result is null or invalid, “-” is the value. For example, if the formula divided by 0. If you want to show “-” for 0 or negative values in your forecast, use the IF function in your formula to detect 0 or negative numbers.

**Custom Reference Data Column Result** Use the appropriate field based on whether your column output is of Currency or Number type.

- ExtensionCurrency0 or ExtensionNumber0
- ExtensionCurrency1 or ExtensionNumber1
- ExtensionCurrency2 or ExtensionNumber2
- ExtensionCurrency3 or ExtensionNumber3
- ExtensionCurrency4 or ExtensionNumber4

## Usage

Each forecast type can include any combination of custom calculated columns and reference data columns, as long as they don’t exceed five in number. For example, a forecast type can have two custom calculated columns and three custom reference data columns.

Custom calculated columns can’t be adjusted and aren’t included in rollups. In the UI, custom calculated columns can’t indicate changes in the last 7 days.

If you have at least one custom calculated column in an active or inactive forecast type, you can’t do the following until you’ve removed the column.

- Switch from single category to cumulative rollups in Forecast Settings
- Enable the Most Likely category
- Disable Show Quotas (only if your custom calculated column’s formula refers to a quota value)

