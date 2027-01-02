---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75302437c1a911a059da06fc5ae2e624d31c3ee382d1b9f38b129d8939d3e4f2
title: Sustainability Carbon Inventory Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-sustainability-carbon-inventory-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-sustainability-carbon-inventory-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45b5a562cd43e030eb03928f86ad12aa4e3a062702036ea79db9c34f1fe7ed55
products:
  - Net Zero
---

# Sustainability Carbon Inventory Input

Input representation of the annual emissions inventory creation request.

## JSON Example


```nolang
{
  "name": "Annual Emissions Inventory 2020",
  "year": "2020",
  "stnryAssetCrbnFtprnt": {
    "footprintStage": "Internal Audit"
  },
  "vehicleAssetCrbnFtprnt": {
    "footprintStage": "Internal Audit"
  },
  "scope3CrbnFtprnt": {
    "footprintStage": "Internal Audit"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|Name of the annual emissions inventory.|Required|54.0|
|`scope3CrbnFtprnt`|[Scope 3 Carbon Footprint Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-scope3-carbon-footprint-input.md)|Carbon footprint from scope 3 category of greenhouse gas emissions, such as emissions from sources owned or controlled by other entities in your organization.|Required|54.0|
|`stnryAssetCrbnFtprnt`|[Stationary Asset Carbon Footprint Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-stationary-asset-carbon-footprint-input.md)|Stationary asset carbon footprint from environmental sources, such as a commercial building or a data center.|Required|54.0|
|`vehicleAssetCrbnFtprnt`|[Vehicle Asset Carbon Footprint Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-vehicle-asset-carbon-footprint-input.md)|Vehicle asset carbon footprint from vehicle assets, such as fleet vehicles, corporate aircraft, and company shuttles.|Required|54.0|
|`year`|String|Year considered for the annual emissions inventory. You can create only one annual emissions inventory for a specific year.|Required|54.0|

