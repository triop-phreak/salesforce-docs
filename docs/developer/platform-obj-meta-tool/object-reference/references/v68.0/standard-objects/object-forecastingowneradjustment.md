---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caef59ea0f46d9fe634522e124cd787b517c07c98e683051f6b86949afa1ab60
title: ForecastingOwnerAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingowneradjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingowneradjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1647a3e199e5c2a047c61580e8586e670408b0262ac8d2b7574636f8472b2d02
products:
  - Salesforce Platform
---
# ForecastingOwnerAdjustment

This object represents an individual forecast user’s adjustment of their *own* forecast, including territory forecasts they own, via a ForecastingItem.

## Version

Introduced in API version 33.0.

This object is different from the ForecastingAdjustment object, which represents managers’ adjustments of *subordinates’* and child territories’ forecasts.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### ForecastCategoryName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The category within the sales cycle that an opportunity is assigned to based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted, and Closed. You can add a Most Likely category and can customize forecast category names in single category rollups. The forecast categories display information for that specific category; for example, Best Case only reflects amounts in the Best Case category.

### ForecastOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the forecast owner.
- **Relationship name:** ForecastOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ForecastingGroupItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the owner adjustment belongs to. This field is a relationship field.
- **Relationship name:** ForecastingGroupItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingGroupItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html)

### ForecastingItemCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 34.0
- **Description:** This field indicates which type of forecast rollup the owner adjustment belongs to. Depending on whether your organization uses individual forecast category rollups or cumulative forecast rollups, you have these possible values for the `ForecastingItemCategory` field.

- ***Individual forecast category rollups:***: - PipelineOnly - Rollup from Pipeline opportunities only.
- BestCaseOnly - Rollup from Best Case opportunities only. Adjustable.
- MostLikelyOnly - Rollup from Most Likely opportunities only. Adjustable.
- CommitOnly - Rollup from Commit opportunities only. Adjustable.
- ***Cumulative forecast rollups:***: - OpenPipeline - Rollup from Pipeline + Best Case + Most Likely + Commit opportunities.
- BestCaseForecast - Rollup from Best Case + Most Likely + Commit + Closed opportunities. Adjustable.
- MostLikelyForecast - Rollup from Most Likely + Commit + Closed opportunities. Adjustable.
- CommitForecast - Rollup from Commit + Closed opportunities. Adjustable.
- ***Either cumulative or individual forecast category rollups:***: - ClosedOnly - Rollup from Closed opportunities only.

The `ForecastingItemCategory` field differs from the `ForecastCategoryName` field.

- The `ForecastCategoryName` field represents the forecast category of the *underlying opportunities* rolling up to forecast amounts. In organizations using cumulative forecast rollups, the `ForecastCategoryName` field can be null because the cumulative forecast amounts include opportunities from multiple forecast categories.
- The new `ForecastingItemCategory` field represents the *type of rollup* a forecast amount or adjustment is from. In organizations using individual forecast category columns, it contains the individual forecast rollup categories. In organizations using cumulative forecast rollups, it contains the cumulative rollup categories.

When inserting owner adjustments, the values you insert for `ForecastCategoryName` and `ForecastingItemCategory` must be compatible with each other. In organizations using cumulative forecast rollups, the `ForecastCategoryName` is nillable. These pairs are the valid pairs.

- **Individual forecast category rollups:**
- **Cumulative forecast category rollups:**
- **Possible values:**
  - **ForecastCategoryName** — ForecastCategoryName

### ForecastingItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related ForecastingItem.
- **Relationship name:** ForecastingItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingitem.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the related ForecastingType.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### IsAmount

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, then the adjustment is made in a revenue amount. If `false`, then `IsQuantity` must be `true`.
- **Default value:** false

### IsQuantity

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, then the adjustment is made in a quantity amount. If `false`, then `IsAmount` must be `true`.
- **Default value:** false

### OwnerAdjustedAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The revenue amount of an individual forecast item, after an adjustment.

### OwnerAdjustedQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The quantity amount of an individual forecast item, after an adjustment.

### OwnerAdjustmentNote

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A text note providing information about the adjustment. The maximum length is 255 characters. This field does not appear in reports.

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
- **Description:** The Product Family for the adjustment. Read only.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort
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

Use this object to obtain a user’s adjustment details for a specified ForecastingItem in their own forecast.

**note:** Beginning with API version 30.0, organizations can have more than one forecasting type enabled. The `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingOwnerAdjustment`, `ForecastingItem`, and `ForecastingFact` objects can all have records with different `ForecastingTypeId` values. Use the ForecastingType object to determine the ID for each forecast type and then filter `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingItem`, or `ForecastingFact` records as necessary.

- **[ForecastingOwnerAdjustmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md) (API version 62.0)**: Change events are available for the object.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ForecastingOwnerAdjustmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

