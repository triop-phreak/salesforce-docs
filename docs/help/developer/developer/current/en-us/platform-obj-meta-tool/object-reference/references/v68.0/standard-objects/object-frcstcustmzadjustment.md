---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0e8d7d56332ea7e2952f2d3c7d0fb55aa7627a8eda8dc12a3d9a2be6afe7eb5
title: FrcstCustmzAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-frcstcustmzadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-frcstcustmzadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbd60c4fdac9b39950353f158126c3df768a50a401e6815c89ba9ebeff47fb75
products:
  - Salesforce Platform
---
# FrcstCustmzAdjustment

Represents an individual forecast manager’s adjustment of a subordinate’s consumption forecast.

## Version

Introduced in API version 62.0.

Available in API version 63.0 and later. This object is different from the ForecastingAdjustment object, which represents managers’ adjustments of subordinates’ pipeline forecasts.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustedAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The revenue amount of an individual forecast item, after an adjustment.

### AdjustedQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The quantity amount of an individual forecast item, after an adjustment.

### AdjustmentNote

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A text note providing information about the adjustment. The maximum length is 255 characters.

This field doesn’t appear in reports.

### ForecastingCustomCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The ID of the forecasting custom category.

This field is a relationship field.
- **Relationship name:** ForecastingCustomCategory
- **Relationship type:** relationship
- **Refers to:** [ForecastingCustomCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcustomcategory.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the related forecasting type.

This field is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### IsAmount

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, then the adjustment is made in a revenue amount. If `false`, IsQuantity must be set to `true`.

The default value is `false`.
- **Default value:** false

### IsQuantity

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the adjustment is made in a quantity amount. If `false`, IsAmount must be set to `true`.

The default value is `false`.
- **Default value:** false

### PeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Period ID for the adjustment.

This field is a relationship field.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** Reserved for future use.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FrcstCustmzAdjustmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [FrcstCustmzAdjustmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FrcstCustmzAdjustmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FrcstCustmzAdjustmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FrcstCustmzAdjustmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

