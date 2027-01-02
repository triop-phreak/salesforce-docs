---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 727efb7ab3772c94e930f7200a1b912343a0b07a65ac7e181ab329dea724a541
title: ForecastingGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastinggroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9623dcfa4ae2d312d9ed359b191833f3eea32fc06a466b3fec098b1bd085cbe
products:
  - Salesforce Platform
---
# ForecastingGroup

Represents groups used to roll up forecast totals on the forecasts page.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Available for forecast types created in Spring ‘24 or later and that are based on the Opportunity and Opportunity Product objects.
- You can only add groups to new forecast types.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer (API) name of the forecast group.

### DisplayPosition

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The order in which forecasting dimensions are displayed on the forecasts page. Each value is unique to a dimension.

### ForecastingTypeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The ID of the forecast type associated with the forecasting group.

This field is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### GroupField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The field name of the custom picklist used as a group. Possible values include custom, single-selection picklists available in `SourceObject`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the custom picklist identified as the group.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for this object, which displays in Setup. The label is in the default language locale for the organization. If there’s no default language locale, the label is in en_US.

### SourceObject

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The entity the picklist used for the forecast group is on.
- **Possible values:**
  - **Opportunity** — Opportunity
  - **OpportunityLineItem** — OpportunityLineItem
  - **Product2** — Product2

## Usage

Each forecast group can apply to only one forecast type.

