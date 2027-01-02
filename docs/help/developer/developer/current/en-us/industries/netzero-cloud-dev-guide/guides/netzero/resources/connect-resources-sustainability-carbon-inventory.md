---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a301ad57e446d812195305dc7e7f59ef308349735bde60bd4aa6f4f4fe7dc08b
title: Carbon Inventory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/resources/connect-resources-sustainability-carbon-inventory.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-resources-sustainability-carbon-inventory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4650560be1f8f604f9f32519cc5300ef1bc29852e41196e6ab717c1d36a533f0
products:
  - Net Zero
---

# Carbon Inventory

Capture your organization’s carbon footprint from a source for a certain time period by creating an annual emissions inventory. Using this data as the base, achieve your emissions reduction targets and fulfill your Net Zero commitment.

## Resource


```nolang
/connect/sustainability/carbon-inventory
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|Name of the annual emissions inventory.|Required|54.0|
|`scope3CrbnFtprnt`|[Scope 3 Carbon Footprint Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-requests-scope3-carbon-footprint-input.md)|Carbon footprint from scope 3 category of greenhouse gas emissions, such as emissions from sources owned or controlled by other entities in your organization.|Required|54.0|
|`stnryAssetCrbnFtprnt`|[Stationary Asset Carbon Footprint Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-requests-stationary-asset-carbon-footprint-input.md)|Stationary asset carbon footprint from environmental sources, such as a commercial building or a data center.|Required|54.0|
|`vehicleAssetCrbnFtprnt`|[Vehicle Asset Carbon Footprint Input](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/requests/connect-requests-vehicle-asset-carbon-footprint-input.md)|Vehicle asset carbon footprint from vehicle assets, such as fleet vehicles, corporate aircraft, and company shuttles.|Required|54.0|
|`year`|String|Year considered for the annual emissions inventory. You can create only one annual emissions inventory for a specific year.|Required|54.0|

## Response Body for POST

[Sustainability Carbon Inventory](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/responses/connect-responses-sustainability-carbon-inventory.md)

