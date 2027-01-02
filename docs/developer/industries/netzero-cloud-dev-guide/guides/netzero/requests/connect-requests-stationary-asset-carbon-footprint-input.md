---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8b0877664f3207ad434323d362326dafe51efa858d5dd754b8f7d7323498f51
title: Stationary Asset Carbon Footprint Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-stationary-asset-carbon-footprint-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-stationary-asset-carbon-footprint-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19be6460793fdff16ca512073f78ccd6a67380dd98d3eb83a96c2d6f1797ca5e
products:
  - Net Zero
---

# Stationary Asset Carbon Footprint Input

Input representation of the source to calculate the carbon footprint from stationary assets, such as a commercial building or a data center.

## JSON Example


```nolang

"stnryAssetCrbnFtprnt": {
  "footprintStage": "Internal Audit"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`footprintStage`|String|Specifies the stage of the stationary asset carbon footprint. An annual emissions inventory request is created only for the stationary asset carbon footprints with a footprint stage.|Required|54.0|

