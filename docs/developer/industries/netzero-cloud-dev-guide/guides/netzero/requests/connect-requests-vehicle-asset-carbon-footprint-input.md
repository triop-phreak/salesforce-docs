---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65f7c210560fe0c041811b89f4a7ec07a9fa597fc591a965aa9788678d1fb7ad
title: Vehicle Asset Carbon Footprint Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-vehicle-asset-carbon-footprint-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-vehicle-asset-carbon-footprint-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ef70d6116e61e121aabb432063b69f619142a6600eb3457431f58dfbf7e32be
products:
  - Net Zero
---

# Vehicle Asset Carbon Footprint Input

Input representation of the source to calculate the carbon footprint from vehicle assets, such as fleet vehicles, corporate aircraft, and company shuttles.

## JSON Example


```nolang

"vehicleAssetCrbnFtprnt": {
  "footprintStage": "Internal Audit"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`footprintStage`|String|Specifies the stage of the vehicle asset carbon footprint. An annual emissions inventory is created only for the vehicle asset carbon footprints with a footprint stage.|Required|54.0|

