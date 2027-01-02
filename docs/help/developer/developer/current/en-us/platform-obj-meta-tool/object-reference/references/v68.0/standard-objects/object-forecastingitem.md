---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b717d32149cace14d275f03cfea702e72c5d7ca7080199a363abf4d78739fe4c
title: ForecastingItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0cbaceb9327c6cc2a8a661b61ace9ba41dbaeb65793d5162682ec52ee56808
products:
  - Salesforce Platform
---
# ForecastingItem

This object is read-only used for individual forecast amounts. Users see amounts based on their perspectives and forecast roles.

Other users can see the ForecastingItem object, but not its records. See these access guidelines.

- Users with the “View All Forecasts” permission have access to all ForecastingItem fields.
- Users without the “View All Forecasts” permission have access to all fields for their own subordinates and child territories.

## Version

Introduced in API version 26.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### AmountWithoutAdjustments

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of a person’s owned revenue opportunities and the person's subordinates’ and child territories’ opportunities, without adjustments. Subordinates include everyone reporting up to a person in the role-based forecast hierarchy. This amount is visible only on reports.

### AmountWithoutManagerAdjustment

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The forecast number as seen by the forecast owner. This number is the sum of the owner’s revenue opportunities and the owner’s subordinates’ and child territories’ opportunities, including adjustments made by the forecast owner on the owner's or subordinates’ and child territories’ forecasts. It doesn’t include adjustments made by forecast managers above the owner in the forecast hierarchy.

### AmountWithoutOwnerAdjustment

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The forecast amount as seen by the forecast owner without the owner's adjustment. This amount is the sum of the subordinate's and child territories’ opportunities, including adjustments made by their manager or by the subordinate themselves, plus the rollup of the owner's own opportunities. *It doesn’t include adjustments made by the forecast owner.*

### ForecastAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The revenue forecast from the forecast manager’s perspective and the sum of the owner’s and subordinates’ and child territories’ opportunities, including all forecast adjustments.

### ForecastCategoryName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** A forecast category is the category within the sales cycle to which an opportunity is assigned based on its opportunity stage. The standard forecast categories are Pipeline, Best Case, Commit, Omitted (not included in forecasts), and Closed. Salesforce admins can add a Most Likely category and can customize the forecast category names in single category rollups. Change the forecast category name only. Changing a forecast category’s API name can have unintended results.

### ForecastQuantity

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** The quantity forecast from the forecast manager’s perspective and the sum of the owner’s and subordinates’ opportunities, including all forecast adjustments.

### ForecastingCustomCategoryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ForecastingCustomCategory
- **Relationship type:** relationship
- **Refers to:** [ForecastingCustomCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcustomcategory.html)

### ForecastingGroupItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the forecast total belongs to. This field is a relationship field.
- **Relationship name:** ForecastingGroupItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingGroupItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html)

### ForecastingItemCategory

- **Type:** picklist
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 34.0
- **Description:** This field indicates which type of forecast rollup the forecasting item belongs to. Depending on whether your organization uses individual forecast category rollups or cumulative forecast rollups, you have these possible values for the `ForecastingItemCategory` field.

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

### ForecastingTypeId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 30.0
- **Description:** The ID of the related ForecastingType.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### HasAdjustment

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** A flag that indicates the forecasting item includes a *manager* adjustment. This flag is true only when the item includes an adjustment and the user performing the query has read access to the adjustment.
- **Default value:** false

### HasOwnerAdjustment

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 33.0
- **Description:** A flag that indicates the forecasting item includes an *owner* adjustment. This flag is true only when the item includes an adjustment and the user performing the query has read access to the adjustment.
- **Default value:** false

### IsAmount

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** True indicates that the adjustment is made in a revenue amount. If false, then `IsQuantity` must be true.
- **Default value:** false

### IsQuantity

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 28.0
- **Description:** True indicates that the adjustment is made in a quantity amount. If false, then `IsAmount` must be true.
- **Default value:** false

### IsUpToDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** A flag indicating whether a specific forecasting item reflects current information. For example, if users are making adjustments that are in process, the item isn’t up to date.
- **Default value:** false

### OwnerOnlyAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of a person’s revenue opportunities, without adjustments.

### OwnerOnlyQuantity

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** The sum of a person’s quantity opportunities, without adjustments.

### ParentForecastingItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the ForecastingItem that the current item rolls up to.
- **Relationship name:** ParentForecastingItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingitem.html)

### PeriodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Period ID for the forecast.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### ProductFamily

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** The product family of the forecast item. Read only.

### QuantityWithoutAdjustments

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** The sum of a person’s owned quantity opportunities and also his or her subordinates’ opportunities, without adjustments. Subordinates include everyone reporting up to a person in the forecast hierarchy.

### QuantityWithoutManagerAdjustment

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** The forecast number as seen by the forecast owner. This number is the sum of the owner’s quantity opportunities and subordinates’ opportunities, including adjustments made on the subordinates’ forecasts. It doesn’t include adjustments made by forecast managers above the owner in the forecast hierarchy.

### QuantityWithoutOwnerAdjustment

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The forecast quantity as seen by the forecast owner without the owner's adjustment. This number is the sum of the subordinate's opportunities, including adjustments made by their manager or by the subordinate themselves, plus the rollup of the owner's own opportunities. *It doesn’t include adjustments made by the forecast owner.* This field is available in API version 38.0 and later.

### SubordinateOverrides

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 38.0
- **Description:** The total number of adjustments made to a forecast down the hierarchical chain. For example, User A has a forecast without adjustments. If User A adjusts User B’s forecast, User A’s `SubordinateOverrides` value is 1. Then if User B adjusts User C’s forecast, User A’s `SubordinateOverrides` value is 2. If User A removes his adjustment from User B’s forecast, User A’s `SubordinateOverrides` value is 1.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the territory to forecast on.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Use this object to obtain individual forecast amounts, either with or without adjustments, based on a user’s perspective and forecast role. The ForecastingItem object is visible to all users, but only forecast managers and users above them in the forecast hierarchy can read or write ForecastingAdjustment records.

**note:** Beginning with API version 30.0, organizations can have more than one forecasting type enabled. The `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingOwnerAdjustment`, `ForecastingItem`, and `ForecastingFact` objects can all have records with different `ForecastingTypeId` values. Use the ForecastingType object to determine the ID for each forecast type and then filter `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingItem`, or `ForecastingFact` records as necessary.

