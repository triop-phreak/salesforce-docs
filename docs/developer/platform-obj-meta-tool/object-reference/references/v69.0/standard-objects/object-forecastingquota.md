---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a364ba6b9471e0b9475c236a173c1ab8272d3da8f03ae31cabda69ce10c9b73
title: ForecastingQuota
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-forecastingquota.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingquota.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1add8beb8321ce3ba3f4334ef35378e85db9650993176a9022277e4205088f06
products:
  - Salesforce Platform
---
# ForecastingQuota

This object represents an individual user’s or territory’s quota for a specified time period.

## Version

Introduced in API version 25.0.

Forecast managers can view the forecasts of subordinates and territories below them in the forecast hierarchy.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### ForecastingGroupItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the quota belongs to. This field is a relationship field.
- **Relationship name:** ForecastingGroupItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingGroupItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html)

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
- **Description:** Period ID for the quota. Read only.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### ProductFamily

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The product family for the quota.

### QuotaAmount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The revenue quota amount for an individual user or territory and for a specific period.

### QuotaOwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID that identifies the quota owner.
- **Relationship name:** QuotaOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### QuotaQuantity

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The quantity quota amount for an individual user and for a specific period.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The start of the quota, expressed as month and year. The date can include any day in a given month. Stored using the first date of the month.

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID of the territory to forecast on.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Use this object to get an individual user’s or territory’s quota for a specified time period.

**note:** Beginning with API version 30.0, organizations can have more than one forecasting type enabled. The `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingOwnerAdjustment`, `ForecastingItem`, and `ForecastingFact` objects can all have records with different `ForecastingTypeId` values. Use the ForecastingType object to determine the ID for each forecast type and then filter `ForecastingQuota`, `ForecastingAdjustment`, `ForecastingItem`, or `ForecastingFact` records as necessary.

