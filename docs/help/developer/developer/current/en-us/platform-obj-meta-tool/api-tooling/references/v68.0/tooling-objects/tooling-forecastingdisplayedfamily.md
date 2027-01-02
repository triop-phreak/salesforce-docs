---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516a51c1b53bb1a6c88cfa138f249db657b8b9333e1ca2592592a957cfba676a
title: ForecastingDisplayedFamily
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-forecastingdisplayedfamily.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-forecastingdisplayedfamily.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d4025613f5cc45d0aafcafcbf39ae53169b2c1a81f2f55bd9f4c28a7908834
products:
  - Salesforce Platform
---
# ForecastingDisplayedFamily

Represents the product families that an admin chooses to allow forecasting on in Lightning Experience.

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Fields

### DisplayPosition

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The order in which product families are displayed on the forecasts page. Each value is unique to a product family.

### ProductFamily

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The product family available to forecast on. Each product family is unique.
- **Possible values:**
  - **TestVal1** — TestVal1
  - **TestVal2** — TestVal2
  - **TestVal3** — TestVal3

