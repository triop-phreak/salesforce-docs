---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25377068f5e8284c15c3dd0f9e470816925e817d0df31bad9cc36a2ef4f1509a
title: ForecastingCustomData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingcustomdata.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingcustomdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d35773e3c60dfb2bdbf350b6c03c1355f1ebaaade9e33c5d4e274d4a3c9eebd1
products:
  - Salesforce Platform
---
# ForecastingCustomData

Represents forecast data from external sources to display in the forecasts page. For example, risk or last year’s revenue.

This object doesn’t support forecast rollups or adjustments. Number and currency columns are supported only.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Available in Enterprise Edition and above, and in Professional Edition with an add-on license. Access to this object requires the Manage Forecasts Custom Data user permission.

## Fields

### ForecastOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast owner. This field is a relationship field.
- **Relationship name:** ForecastOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ForecastingGroupItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the custom data belongs to. This field is a relationship field.
- **Relationship name:** ForecastingGroupItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingGroupItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast type. This field is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### PeriodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Read only. Period ID for the custom data. This field is a relationship field.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### ProductFamily

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The user-defined product family available to forecast on. Each product family is unique.
- **Possible values:**
  - **[user-defined]** — [user-defined] — For example, `Electronics` or `Appliances`.
  - **None** — None

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort
- **Description:** The start of the custom data, expressed as month and year. The date can include any day in a given month. Stored using the first date of the month.

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the territory to forecast on.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

Each record displays as a custom column on the forecasts summary page.

