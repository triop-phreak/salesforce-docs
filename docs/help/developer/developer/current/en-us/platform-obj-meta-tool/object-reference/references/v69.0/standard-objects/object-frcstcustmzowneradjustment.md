---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60088a00ed3ee2a5db76550087dffedefcc83ef6b57ed43d05a346cc3a5fdb64
title: FrcstCustmzOwnerAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-frcstcustmzowneradjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-frcstcustmzowneradjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b6bb7dca6d7e035777e52c7e86897146ea03670e2f7649b64fbc6c3e4fec80e
products:
  - Salesforce Platform
---
# FrcstCustmzOwnerAdjustment

Represents an individual forecast user’s adjustment of their own consumption forecast.

## Version

Introduced in API version 62.0.

Available in API version 63.0 and later. This object is different from the ForecastingOwnerAdjustment object, which represents users’ adjustments of their pipeline forecasts.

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

### CustomDimension

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the additional dimension of the forecasting adjustment. For example, account ID, use case ID.

Any data imported from an external source must be exactly 15 characters.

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

- [FrcstCustmzOwnerAdjustmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [FrcstCustmzOwnerAdjustmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [FrcstCustmzOwnerAdjustmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FrcstCustmzOwnerAdjustmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [FrcstCustmzOwnerAdjustmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

