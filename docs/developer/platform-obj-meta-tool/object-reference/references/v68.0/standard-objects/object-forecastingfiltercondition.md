---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb854b51b4f88d13bbb7a866464c126f75fc7d1b4691e87f302cf13fc620985b
title: ForecastingFilterCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingfiltercondition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingfiltercondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e04c417eed5c63470887decdb32b0e5b2b89770a46b27266971863657670c11
products:
  - Salesforce Platform
---
# ForecastingFilterCondition

Represents the custom filter condition logic for including or excluding data from opportunity forecasts.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts permission OR Allow Forecasting permission OR delegated forecast manager status can access this object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name of the forecast filter condition.

### FieldName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the opportunity field to be filtered.

### ForecastingFilterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast filter. This is a relationship field.
- **Relationship name:** ForecastingFilter
- **Relationship type:** relationship
- **Refers to:** [ForecastingFilter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingfilter.html)

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the forecast filter condition.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this object, which displays in Setup. The label is in the default language locale for the organization. If there’s no default language locale, the label is in en_US.

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The operator in the filter condition. Possible values are:

- equals
- greaterOrEqual – greater than or equal to
- greaterThan
- lessOrEqual – less than or equal to
- lessThan
- notEqual

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort
- **Description:** The index value for the condition. This value represents the condition in the FilterLogic field in the ForecastingFilter object. For example, 1.

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the filter condition. If multiple values are specified, they must be separated by a comma delimiter.

  **note:** If you have multiple currencies enabled, and add a custom filter on a currency field as part of your forecast type definition, the corporate currency at the time the filter was created is used. If you have a single currency enabled, the absolute value is used in your filter condition.

## Usage

A forecast type can contain up to three filter conditions.

