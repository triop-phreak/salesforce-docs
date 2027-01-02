---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ae743e027ebd803a625f66b564785b920d582ec8bb98a195459cce003eba553
title: Initiate File Upload Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-initiate-file-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-initiate-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bff7188f96846680b5a506e77e3ec449aa61b58ace4f372c2b350afa799e745
products:
  - Public Sector
---

# Initiate File Upload Input

Input representation for Initiate File Upload.

## JSON Example


```nolang
{
  "contextId": "500xx000000bncfAAA",
  "fileName": "abc.json",
  "contentSize": 1048576000,
  "contentType": "application/json"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|contentType|String|This represents the file's content type.|Required|65.0|
|contentSize|Long|The size of the file being uploaded in bytes.|Required|65.0|
|fileName|String|Name of the file|Required|65.0|
|contextId|String|This is the context ID from where the file upload has been triggered. For example, it can be an ID of Case, Contact, or Account.|Optional|65.0|

