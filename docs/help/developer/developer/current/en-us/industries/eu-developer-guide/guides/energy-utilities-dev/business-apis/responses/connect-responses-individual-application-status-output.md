---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0dd9ce2d9537ea41f81a675dd3bbd61655b2b422e0550b6644267fdfa92909
title: Individual Application Status Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-individual-application-status-output.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-individual-application-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 598209e41fe0034a63ce5b9f8cc0e198ae8f54aa6eed90f7f18ffac3824e29bd
products:
  - Energy and Utilities
---

# Individual Application Status Details

Use this response type to interpret application counts for each status value in aggregate results.

## JSON Example


```nolang

{
  "status": "Submitted",
  "value": 12
}
            
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`status`|String|Name of the application status bucket.|Optional|60.0|
|`value`|Integer|Number of applications in this status.|Optional|60.0|

