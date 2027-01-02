---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 927f126497cb03be15fff31d57991523ed1e901f3e5860ba80c250524186b02f
title: Period
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-period.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f744b1558b3f4b09bc146c06b0a328d1e53fab9d9586893bcb920f54fac2917f
products:
  - Salesforce Platform
---
# Period

Represents a fiscal period defined in FiscalYearSettings.

## Version

Introduced in API version 7.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only Chatter Free users and standard users can access this object.

## Fields

### EndDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The last date of the fiscal period.

### FiscalYearSettingsId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** The parent record for this period.

This is a relationship field.
- **Relationship name:** FiscalYearSettings
- **Relationship type:** relationship
- **Refers to:** [FiscalYearSettings](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fiscalyearsettings.html)

### FullyQualifiedLabel

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 37.0
- **Description:** Represents the period’s complete name in the UI. For example, “September FY 2016”.

### IsForecastPeriod

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the period is associated with Salesforce Forecasting (`true`) or not (`false`).
- **Default value:** false

### Number

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the labeling scheme of your fiscal year's quarters or months is numbered, this field indicates the relative number of the row.

### PeriodLabel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the months in your fiscal year use custom names, then this field contains the appropriate name for rows of type Month.

### QuarterLabel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the quarters in your fiscal year use custom names, then this field contains the appropriate name for rows of type Quarter.

### StartDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The first date of the fiscal period.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates whether the period is of type Month, Quarter, Week, or Year. Label is the field value.

## Usage

In API version 36.0 and earlier, querying the Period object yields no results. In API version 37.0 and later, a query returns period records.

