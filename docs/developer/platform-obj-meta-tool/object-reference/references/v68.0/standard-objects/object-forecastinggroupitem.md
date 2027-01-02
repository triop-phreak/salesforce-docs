---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f440d68f3cc015928b465c41dbcaec5348963cca8e51ef0a6af51f0ff63ab2fe
title: ForecastingGroupItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastinggroupitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc159e7137a7bdb020b87e05e97d5ae311b0c58d2d38664b46356e42fda0acf5
products:
  - Salesforce Platform
---
# ForecastingGroupItem

Represents the value within the picklist that is specified as the forecasting group for a forecast type. For example, if you have a forecasting group that identifies the industry an opportunity is part of, this object represents the value in the the industry picklist that’s chosen to be part of the group.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DisplayPosition

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Indicates the order in which the value displays among other values in the group on the forecasts page.

### ForecastingGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** This field is a relationship field.
- **Relationship name:** ForecastingGroup
- **Relationship type:** masterdetail
- **Refers to:** [ForecastingGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroup.html)

### SourceValueApiName

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The API name that’s derived from the group value.

### SourceValueLabel

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The label that’s derived from the group value.

### SourceValueTranslatedLabel

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** If one exists, the translated version of the group value.

## Usage

New forecast types based on opportunities or opportunity products can include a forecasting group. This group is based on a custom, single-selection picklist that’s defined on the Opportunity, OpportunityLineItem, or Product2 objects. The picklist that’s chosen for the group can contain more values than are needed for the type.

