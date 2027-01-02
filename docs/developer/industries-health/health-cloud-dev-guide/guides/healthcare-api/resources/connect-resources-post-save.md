---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc6eaed22aa30940a654e54a8a70286a962bd5a669738c017c63b4f55d300502
title: Post Save Operations (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-post-save.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-post-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 787f5319bbeac5977bb2142f5850de3cfe162c7500870e45b42c4904c6c7230e
products:
  - Health
---

# Post Save Operations (POST)

Launches downstream notification alerts and validation calculations against saved objects.

## Resource


```nolang
/connect/document-ai-automation/actions/post-save
```

## Available Version

68.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "templateIdentifier": "InvoiceTemplate",
  "savedRecords": [
    {
      "id": "a1x5g000000ABC123",
      "objectName": "Invoice__c",
      "referenceId": "INV_1"
    }
  ]
}

```

## Properties

|Property​ Name|Type|Des​cription|Required|
|--------------|----|------------|--------|
|`template​Iden​tifier`|String|The identification lookup mapping template tracking string.|Required|
|`saved​Records`|Object|The summary target collection listing successfully inserted record objects reference IDs.|Required|

## Response Body for POST

[Post Save Operations](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-post-save-output.md)

