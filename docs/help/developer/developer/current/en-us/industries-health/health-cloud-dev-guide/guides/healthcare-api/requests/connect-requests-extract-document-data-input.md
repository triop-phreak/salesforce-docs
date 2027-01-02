---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2eaf9e128540c73f197adc3b8c9678999c16c139e598ddee1bab77e8bddca797
title: Extract Document Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-extract-document-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-extract-document-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 512aad9d86c5e821aa2639d10b970c31ee07927a1a227f072e9c1a6cccc1814d
products:
  - Health
---

# Extract Document Data Input

The request payload containing file properties and template tracking variables.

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

