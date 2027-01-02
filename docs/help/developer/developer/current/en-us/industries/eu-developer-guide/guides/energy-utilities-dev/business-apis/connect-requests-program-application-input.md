---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63a24c9fc14e49f83820056fccf7ce5ba29f435e536092d2911f2233c604851f
title: Program Application Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/connect-requests-program-application-input.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-requests-program-application-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6ed7c825bc59b23fd25a3446e4a37fdf01f12ae5e9c26773d23f6862b56d263
products:
  - Energy and Utilities
---

# Program Application Input

Input representation of an application to a program.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|A valid ID of an account.|Required|58.0|
|`applicationItems`|[Program Application Item Input[]](connect-requests-program-application-item-input.md)|A list of application line items associated with the program.|Required|58.0|
|`description`|String|Description of the application.|Optional|58.0|
|`files`|[Program Application File Input[]](connect-requests-program-application-file-input.md)|A list of ContentDocument IDs.|Optional|58.0|
|`programId`|String|A valid ID of a program.|Required|58.0|

