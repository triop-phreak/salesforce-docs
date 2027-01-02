---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03d15b2ed439f6f0ed4740b81f7fc337524c4c2ed7c4c61ef1a806477cad879d
title: Scope 3 Carbon Footprint Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-scope3-carbon-footprint-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-scope3-carbon-footprint-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2667b0fb938e6124585799d217b3b34ffd68fe272507482404aab9f97b616c1
products:
  - Net Zero
---

# Scope 3 Carbon Footprint Input

Input representation of the source to calculate the scope 3 carbon footprint. A scope 3 carbon footprint covers greenhouse gas emissions from sources owned or controlled by other entities in your organization.

## JSON Example


```nolang

"scope3CrbnFtprnt": {
  "footprintStage": "Internal Audit"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`footprintStage`|String|Specifies the stage of the scope 3 carbon footprint. An annual emissions inventory is created only for the scope 3 carbon footprints with a footprint stage.|Required|54.0|

