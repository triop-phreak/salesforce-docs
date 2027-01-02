---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a505fb3780b4842a992d14e40d12181869f9f813a0123bd3f53a2a537c8b32
title: Promotion Import Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/resources/connect-resources-get-promotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/connect-resources-get-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f9c77c097004f3fc8dd42df0c7dbdbb8f2b68b7a9d61f3929817a26568b0904
products:
  - Consumer Goods
---

# Promotion Import Status

An import started with `BEGIN_PROMOTION_IMPORT` can be monitored with this endpoint. It takes the import ID and returns the status of the number of promotions. The import process will be complete, after all the promotions have been moved to either `Calculated` or `Error` status.

## Resource


```nolang
promotions/status?importId=<string>
```

## Available Version

55

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for POST

[Import Status Output Representation](https://developer.salesforce.com/docs/industries/retail-api/responses/connect-responses-ingest-promotion-output.md)

