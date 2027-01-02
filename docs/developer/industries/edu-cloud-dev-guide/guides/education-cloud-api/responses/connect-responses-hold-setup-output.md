---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4614e955d9d7bf783ec101515bc399a225dca170da964fc5a2d3a65ddc42916f
title: Hold Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-hold-setup-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-setup-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32aa8160ca42697a9310b90da816fe15d0d05791a8663405c98d84cd1622d356
products:
  - Education
---

# Hold Setup

Output representation of the response details to create a hold setup.

## JSON Example


```nolang
{
  "regulatoryCodeId": "0x8y556ddd",
  "regulatoryCodeRegClVerId": [
    "0x8y556dd3",
    "0x7725ss"
  ],
  "aptAssignmentId": "0x5567777d"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`aptAssignmentId`|String|Unique ID of the action plan template created for the hold.|Big, 64.0|64.0|
|`regulatoryCodeId`|String|Unique ID of the Hold that was setup.|Big, 64.0|64.0|
|`regulatory​CodeRegClVerId`|String[]|Unique ID of the regulatory code regulation clause version associated with the hold.|Big, 64.0|64.0|

