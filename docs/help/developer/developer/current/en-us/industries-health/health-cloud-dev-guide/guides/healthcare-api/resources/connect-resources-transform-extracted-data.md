---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bab36376f381ce8dff59f384444ca074332d24e065fd203443a76d76ee982a8
title: Transform Extracted Data (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-transform-extracted-data.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-transform-extracted-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 678601acd8b06e1bcedeb2aa3727fc55c87f6d2738570aaa243da41a9550c873
products:
  - Health
---

# Transform Extracted Data (POST)

Transforms stringified JSON extraction outputs into organized object mapping parameters synchronously.

## Resource


```nolang
/connect/document-ai-automation/actions/transform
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
|`templateIdentifier`|String|The ID or name tracking the active target processing template.|Required|
|`extractedData`|Object|The extraction model payload containing a copy of the raw extracted data string.|Required|

## Response Body for POST

[Transform Extracted Data](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-transform-extracted-data-output.md)

