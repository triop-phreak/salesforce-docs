---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9c4d66675a225f3fec7b6e8345b2863629516b19be8ae14e1f1f49dbf998d27
title: Complete File Upload Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-complete-file-upload.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-complete-file-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6169ac650ddbd18aba89c7410557f71b3f2c079db958d1a6058447a5769b8ac0
products:
  - Public Sector
---

# Complete File Upload Input

Input representation for Complete File Upload.

## JSON Example


```nolang
{
  "uploadId": "7aa1a0f4-5e7e-4de5-a880-c4d90237ad1d",
  "fileId": "sfdc/case/abc.txt", 
  "fileName": "abc.txt",
  "contentType": "image/png", 
  "contextId": "500SG00000oPHkzYAG",
  "uploadParts": [
    {
      "partNumber": "1",
      "etag": "33a64df551425fcc55e4d42a148795d9f25f89d4"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|uploadId|String|A unique identifier for the file being uploaded.|Optional|65.0|
|uploadParts|Array|An array of objects that holds partNumber and eTag.|Optional|65.0|
|fileId|String|The ID of the file.|Required|65.0|
|fileName|String|Name of the file|Required|65.0|
|contextId|String|This is the context ID from where the file upload has been triggered. For example, it can be an ID of Case, Contact, or Account.|Optional|65.0|
|contentType|String|This represents the file's content type.|Optional|65.0|

