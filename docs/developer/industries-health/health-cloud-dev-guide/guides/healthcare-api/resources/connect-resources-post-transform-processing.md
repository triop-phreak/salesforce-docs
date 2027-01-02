---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e85db603b5b32209ccbd5f425984c62c41643438a6ce5ac1d6c243ec9653b3e
title: Post Transform Data Processing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-post-transform-processing.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-post-transform-processing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa8a4ab98f6d84861fe0962d8bd4455737f255e6c6752b7569976e0947aede8
products:
  - Health
---

# Post Transform Data Processing (POST)

Synchronously runs custom post-processing layout adjustments on transformed hierarchical models.

## Resource


```nolang
/connect/document-ai-automation/actions/post-transform
```

## Available Version

68.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "templateIdentifier": "a1x5g000000ABC123",
  "extractedData": {
    "version": "V1",
    "data": "{\"Invoice\":[{\"referenceId\":\"INV_1\",\"InvoiceNumber\":{\"value\":\"INV-001\",\"confidenceScore\":0.95}}]}",
    "errors": null
  }

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`templateIdentifier`|String|The tracked processing identification lookup string.|Required|
|`extractedData`|Object|Extracted data in ExtractServiceOutputModel format.|Required|

## Response Body for POST

[Post Transform Data Processing](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-transform-extracted-data-output.md)

