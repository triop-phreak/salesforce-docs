---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4abd81e78508527fb5544f1d199f2b19853885b67fd67e8ea3df9a6df6ca520
title: ForecastingDisplayedFamily
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-forecastingdisplayedfamily.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingdisplayedfamily.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1d75b68ec0ff1f0836d36cb0418147bcdc1a537562fc6967c7dd4b1039dadb9
products:
  - Salesforce Platform
---
# ForecastingDisplayedFamily

Represents the table in Forecasts Settings where an admin selects the product families that users can forecast on in Lightning Experience.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only standard users with the View All Forecasts or Allow Forecasting permission or delegated forecast manager status can access this object.

## Fields

### DisplayPosition

- **Type:** int
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The order in which product families are displayed on the forecasts page. Each value is unique to a product family.

### ProductFamily

- **Type:** picklist
- **Properties:** Filter, Group, Sort
- **Description:** The product family available to forecast on. Each product family is unique.

