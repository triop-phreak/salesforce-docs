---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60f918bfef5561ffdb127a59ce7e35a5cdd36101d2435f786c1b69b582a502ff
title: ForecastingUserPreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-forecastinguserpreference.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinguserpreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e1bbadaf5b1db6b3d6a7dbf4cafd22f2a3721d73dd75f1ea653593a6bb3a4e1
products:
  - Salesforce Platform
---
# ForecastingUserPreference

Represents the forecasting selections that a user has made, such as display options, date range, forecasting type, and currency.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique system-generated numerical identifier for the user.

### ForecastingDisplayedTypeId

- **Type:** reference
- **Properties:** Create, Group, Sort, Update
- **Description:** An identifier for the forecasting type that’s displayed.

### ForecastingPeriodDuration

- **Type:** int
- **Properties:** Create, Group, Nillable, Sort, Update
- **Description:** How long the forecasting period lasts.

### ForecastingPeriodType

- **Type:** picklist
- **Properties:** Create, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The forecasting period’s type.
- **Possible values:**
  - **Month**
  - **Quarter**
  - **Week**
  - **Year**

### ForecastingStartPeriod

- **Type:** int
- **Properties:** Create, Group, Nillable, Sort, Update
- **Description:** The date when the forecasting period begins.

### ForecastingViewCurrency

- **Type:** string
- **Properties:** Create, Group, Nillable, Sort, Update
- **Description:** The currency shown on the forecasts page.

### IsForecastingHideZeroRows

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Description:** Whether the forecasts page shows zero-value rows.

### IsForecastingShowQuantity

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Description:** Whether the forecasts page shows forecast quantity.

### IsHideForecastingGuidedTour

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Description:** Whether the forecasts page shows the guided tour.

### IsHideForecastingQuotaColumn

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Description:** Whether the forecasts page shows a quota column.

### IsShowForecastingChangeSignals

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Description:** Whether the forecasts page shows changes in the last 7 days.

### IsShowForecastingQuotaAttainment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Group, Sort, Update
- **Description:** Whether the forecasts page shows quota attainment information.

