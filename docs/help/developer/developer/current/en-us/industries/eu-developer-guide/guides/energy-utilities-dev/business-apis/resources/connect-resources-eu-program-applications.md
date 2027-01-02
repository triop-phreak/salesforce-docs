---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6cd58b892350b9eb5250f0d3b39149120fde29f00160fe55ce7c6759c756c0f
title: Program Applications (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/resources/connect-resources-eu-program-applications.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-eu-program-applications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e440e9fbcbb3bfb68c88d3b86cdf92fbcabcf185694b3f74b5b41fb966f6ee00
products:
  - Energy and Utilities
---

# Program Applications (GET, POST)

Get individual program applications or submit a new program application through this resource.

## Resource


```nolang
/connect/eu-program/applications
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/eu-program/applications
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

58.0

## HTTP Methods

GET, POST

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`accountId`|String|Filters results by account ID.|Optional|60.0|
|`appName`|String|Filters results by the client application name.|Optional|60.0|
|`enrolleeType`|String|Filters applications by enrollee type.|Optional|60.0|
|`locationId`|String|Filters results by location ID.|Optional|60.0|
|`offset`|Integer|Skips this number of records before returning results.|Optional|60.0|
|`pageSize`|Integer|Maximum number of records returned in one response.|Optional|60.0|
|`programId`|String|Filters applications by program ID.|Optional|60.0|
|`shouldAggregateByStatus`|Boolean|When true, includes counts grouped by application status.|Optional|60.0|
|`sortBy`|String|Field used to sort returned applications.|Optional|60.0|
|`sortOrder`|String|Sort direction, such as ascending or descending.|Optional|60.0|
|`status`|String|Filters results by application status.|Optional|60.0|

## Request Body for POST

### JSON Example


```nolang

{
  "programId": "11Wxx0000004GkaEAE",
  "accountId": "001xx000003GlBHAA0",
  "description": "Individual Application created for Program EV Charger Rebate",
  "applicationItems": {
    "records": [
      {
        "programProductId": "11mxx0000004PROAA2"
      }
    ]
  },
  "files": {
    "records": [
      {
        "contentDocumentId": "069xx0000004DWWAA2"
      }
    ]
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|A valid ID of an account.|Required|58.0|
|`applicationItems`|[Program Application Item Input[]](../connect-requests-program-application-item-input.md)|A list of application line items associated with the program.|Required|58.0|
|`description`|String|Description of the application.|Optional|58.0|
|`files`|[Program Application File Input[]](../connect-requests-program-application-file-input.md)|A list of ContentDocument IDs.|Optional|58.0|
|`programId`|String|A valid ID of a program.|Required|58.0|

## Response Body for GET

[Program Individual Applications Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/responses/connect-responses-program-individual-application-output.md)

## Response Body for POST

[Program Application Output](https://developer.salesforce.com/docs/industries/eu-developer-guide/connect-responses-program-application-output.md)

