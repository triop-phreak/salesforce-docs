---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 875d40687246c4f61b9611e7dcfb1cbc47189bcdd65465edeb1530da4f1e04e2
title: Program Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-program-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-program-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60120a0b07034a66a18b9f81ba62d7ef39f0f205f0fce546bb6fdf8349c186fc
products:
  - Energy and Utilities
---

# Program Details

Inspect the response fields that describe each program and the corresponding application state.

## JSON Example


```nolang

{
  "applicationId": "a3Qxx0000001XYZEA2",
  "applicationStatus": "In Review",
  "businessSector": "Residential",
  "defaultImageComment": "Program hero image",
  "defaultImageUrl": "https://example.my.site.com/images/program-default.png",
  "isActive": true,
  "isRegulatoryProgram": false,
  "name": "Residential Heat Pump Rebate",
  "programDeliveryType": "Rebate",
  "programId": "a1Bxx0000008abcEAA",
  "programManagerId": "005xx00000123AbAAI",
  "programType": "Energy Efficiency",
  "regulatoryProgramName": "Clean Energy Rebate Program",
  "shortForm": "HER",
  "summary": "Provides rebates for qualifying residential heat pump installations."
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`applicationId`|String|Record ID that identifies the application associated with the program.|Optional|60.0|
|`applicationStatus`|String|Current status of the program application.|Optional|60.0|
|`businessSector`|String|Business sector that the program is intended for.|Optional|60.0|
|`defaultImageComment`|String|Alternative text for the default image associated with the program.|Optional|60.0|
|`defaultImageUrl`|String|Default image URL associated with the program.|Optional|60.0|
|`isActive`|Boolean|Indicates whether the program is currently active.|Optional|60.0|
|`isRegulatoryProgram`|Boolean|Indicates whether this is categorized as a regulatory program.|Optional|60.0|
|`name`|String|Display name of the program.|Optional|60.0|
|`programDeliveryType`|String|Delivery model used by the program, such as rebate or incentive.|Optional|60.0|
|`programId`|String|Record ID that identifies the program.|Optional|60.0|
|`programManagerId`|String|User ID of the manager responsible for the program.|Optional|60.0|
|`programType`|String|Program category used for classification.|Optional|60.0|
|`regulatoryProgramName`|String|Regulator-provided name for the program when applicable.|Optional|60.0|
|`shortForm`|String|Acronym or short label for the program.|Optional|60.0|
|`summary`|String|Short summary describing the program.|Optional|60.0|

