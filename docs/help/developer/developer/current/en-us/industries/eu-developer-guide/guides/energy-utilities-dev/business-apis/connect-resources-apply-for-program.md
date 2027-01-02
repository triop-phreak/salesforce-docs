---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfdd72b112526d4c183c32910656e807eb1388c3c7b7e7a43dcb9eddefb1aed9
title: Application for Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/connect-resources-apply-for-program.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-apply-for-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36fef6fe1ba1857847cfc06b31054b35711215b930930fe3d720435480c8d6d4
products:
  - Energy and Utilities
---

# Application for Program

Create an application for a program.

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

POST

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
|`applicationItems`|[Program Application Item Input[]](connect-requests-program-application-item-input.md)|A list of application line items associated with the program.|Required|58.0|
|`description`|String|Description of the application.|Optional|58.0|
|`files`|[Program Application File Input[]](connect-requests-program-application-file-input.md)|A list of ContentDocument IDs.|Optional|58.0|
|`programId`|String|A valid ID of a program.|Required|58.0|

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`applicationDetails`|Object| |Required|58.0|

## Response Body for POST

[Program Application Output](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-program-application-output.md)

