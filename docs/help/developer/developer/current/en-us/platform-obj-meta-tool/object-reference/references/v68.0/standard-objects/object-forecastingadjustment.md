---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c406a752bad4e4a50866da297b2f808f53bb16e4d8703831458544d27cb2c45
title: ForecastingAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 528c1cc5b61bff8b204d75ad03edd9d02750bdae3a4df4958c403d982c007e39
products:
  - Salesforce Platform
---
# ForecastingAdjustment

This object represents an individual forecast manager’s adjustment for a subordinate’s or child territory’s forecast via a ForecastingItem.

## Version

Introduced in API version 26.0.

This object is different from the ForecastingOwnerAdjustment object, which represents forecast users’ adjustments of their *own* forecasts, including territory forecasts they own.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### AdjustedAmount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The revenue amount of an individual forecast item, after an adjustment.

### AdjustedQuantity

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The quantity amount of an individual forecast item, after an adjustment.

### AdjustmentNote

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 31.0
- **Description:** A text note providing information about the adjustment. The maximum length is 255 characters. This field doesn’t appear in reports.

### ForecastCategoryName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The category within the sales cycle that an opportunity is assigned to based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted, and Closed. You can add a Most Likely category and can customize forecast category names in single category rollups. The forecast categories display information for that specific category; for example, Best Case only reflects amounts in the Best Case category.

### ForecastingGroupItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the manager adjustment belongs to. This field is a relationship field.
- **Relationship name:** ForecastingGroupItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingGroupItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html)

### ForecastingItemCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 34.0
- **Description:** The category the forecast belongs to.

- **For individual forecast category rollups, the possible values are:**
- **For cumulative forecast rollups, the possible values are:**
- **For either cumulative or individual forecast category rollups, the possible values are:**
- **Possible values:**
  - **PipelineOnly** — PipelineOnly — Rollup from Pipeline opportunities only.
  - **BestCaseOnly** — BestCaseOnly — Rollup from Best Case opportunities only. The value in this category is adjustable.
  - **MostLikelyOnly** — MostLikelyOnly — Rollup from Most Likely opportunities only. The value in this category is adjustable.
  - **CommitOnly** — CommitOnly — Rollup from Commit opportunities only. The value in this category is adjustable.
  - **OpenPipeline** — OpenPipeline — Rollup from Pipeline, Best Case, Most Likely, and Commit opportunities.
  - **BestCaseForecast** — BestCaseForecast — Rollup from Best Case, Most Likely, Commit, and Closed opportunities. The value in this category is adjustable.
  - **MostLikelyForecast** — MostLikelyForecast — Rollup from Most Likely, Commit, and Closed opportunities. The value in this category is adjustable.
  - **CommitForecast** — CommitForecast — Rollup from Commit and Closed opportunities. The value in this category is adjustable.
  - **ClosedOnly** — ClosedOnly — Rollup from Closed opportunities only.

### ForecastingItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related ForecastingItem.
- **Relationship name:** ForecastingItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingitem.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 30.0
- **Description:** The ID of the related ForecastingType.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### IsAmount

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** If `true`, then the adjustment is made in a revenue amount. If `false`, then `IsQuantity` must be `true`.
- **Default value:** false

### IsQuantity

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** If `true`, then the adjustment is made in a quantity amount. If `false`, then `IsAmount` must be `true`.
- **Default value:** false

### PeriodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Period ID for the adjustment. Read only.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### ProductFamily

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** The Product Family for the adjustment. Read only.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort
- **Description:** The start of the adjustment, expressed as month and year. The date can include any day in a given month. Stored using the first date of the month.

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the territory to forecast on.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Use this object to obtain a manager’s adjustment detail for a specified ForecastingItem. The ForecastingAdjustment object is visible to all users, but only forecast managers and users above them in the forecast hierarchy can read or write ForecastingAdjustment records.

**note:** Beginning with API version 30.0, organizations can have more than one forecasting type enabled. The `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingOwnerAdjustment`, `ForecastingItem`, and `ForecastingFact` objects can all have records with different `ForecastingTypeId` values. Use the ForecastingType object to determine the ID for each forecast type and then filter `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingItem`, or `ForecastingFact` records as necessary.

The `ForecastingItemCategory` field differs from the `ForecastCategoryName` field.

- The `ForecastCategoryName` field represents the forecast category of the *underlying opportunities* rolling up to forecast amounts. In organizations using cumulative forecast rollups, the `ForecastCategoryName` field can be null because the cumulative forecast amounts include opportunities from multiple forecast categories.
- The new `ForecastingItemCategory` field represents the *type of rollup* a forecast amount or adjustment is from. In organizations using individual forecast category columns, it contains the individual forecast rollup categories. In organizations using cumulative forecast rollups, it contains the cumulative rollup categories.

When inserting manager adjustments, the values you insert for `ForecastCategoryName` and `ForecastingItemCategory` must be compatible with each other. In organizations using cumulative forecast rollups, the `ForecastCategoryName` is nillable. The following pairs are valid.

- - **For individual forecast category rollups:**: - `ForecastCategoryName`: `BestCase`, `ForecastingItemCategory`: `BestCaseOnly`
- `ForecastCategoryName`: `MostLikely`, `ForecastingItemCategory`: `MostLikelyOnly`
- `ForecastCategoryName`: `Commit`, `ForecastingItemCategory`: `CommitOnly`
- **For cumulative forecast category rollups:**: - `ForecastCategoryName`: `null`, `ForecastingItemCategory`: `BestCaseForecast`
- `ForecastCategoryName`: `null`, `ForecastingItemCategory`: `MostLikelyForecast`
- `ForecastCategoryName`: `null`, `ForecastingItemCategory`: `CommitForecast`

