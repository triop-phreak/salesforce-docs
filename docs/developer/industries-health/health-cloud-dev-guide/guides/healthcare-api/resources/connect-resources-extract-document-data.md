---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f14b269d2e53f9d109e6c761996b556b1613abbce70cdb4e60ec4d87aa9a941
title: Extract Document Data (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-extract-document-data.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-extract-document-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 923e46fc15b9dea14bd7efcda41b4768f048f036d686fc619a04cdfe8ebd132c
products:
  - Health
---

# Extract Document Data (POST)

Synchronously extracts unstructured file data using an intelligent ingestion template.

## Resource


```nolang
/connect/document-ai-automation/actions/extract
```

## Available Version

68.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "templateIdentifier": "InvoiceTemplate",
  "file":{
          "contentDocumentId":"068xx00000xxbc",
          "data":"base64...",
          "mimeType":"application/pdf"
         }
  "pageRange": "1-5",
  "uploadMethod":"Manual"}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`templateIdentifier`|String|The template identifier (ID or developer name) of the target extraction template.|Required|
|`contentDocumentId`|String|The Salesforce ID of the ContentDocument record.|Required if data is empty.|
|`data`|String|Base64 encoded binary file string.|Required if contentDocumentId is empty.|
|`mimeType`|String|The file format identifier (for example, application/pdf).|Required if data is used.|
|`pageRange`|String|The targeted boundary range of pages to parse (for example, 1-5).|Required when `contentDocumentId` is provided.|
|`uploadMethod`|String|Specifies the processing tracking method. <br/>Available values are:<br/><ul><li>`Manual`</li><li>`Automatic`</li></ul>|Optional|

## Response Body for POST

[Extract Document Data](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-extract-document-data-output.md)

