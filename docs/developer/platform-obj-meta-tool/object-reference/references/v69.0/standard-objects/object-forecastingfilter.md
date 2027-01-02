---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0859a4632fe679582dfd40a6922838a10339c16223b7e8af9678425c21b2f3e7
title: ForecastingFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-forecastingfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b6fea317f9127f46e9bbc71cc7063c63ac865cb4cddb8f2a7b66de740d79f8c
products:
  - Salesforce Platform
---
# ForecastingFilter

Represents the custom filter for including or excluding data from opportunity forecasts.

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
- **Description:** The developer name of the forecast filter.

### FilterLogic

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The logic that controls the evaluation of conditions. Only `AND` is supported. For example, `1 AND 2 AND 3`.

### ForecastingCustomCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ForecastingCustomCategory
- **Relationship type:** relationship
- **Refers to:** [ForecastingCustomCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcustomcategory.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast type. Can be linked only to forecast types created in Summer ’21 and later. This is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### ForecastingTypeSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast type source. Can be linked only to forecast type sources created in Summer ’21 or later and with a forecast source definition with source object of 'Opportunity.' This is a relationship field.
- **Relationship name:** ForecastingTypeSource
- **Relationship type:** relationship
- **Refers to:** [ForecastingTypeSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtypesource.html)

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the forecast filter.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this object, which displays in Setup. The label is in the default language locale for the organization. If there’s no default language locale, the label is in en_US.

