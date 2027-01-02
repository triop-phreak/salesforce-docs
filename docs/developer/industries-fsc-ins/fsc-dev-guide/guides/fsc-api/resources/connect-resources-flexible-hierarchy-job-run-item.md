---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aec72c3c24ae5aadc174ec5a199f1b7dd2b8c72f3d8d0f165a2ecdcf2a84456f
title: Flexible Hierarchy Job Run Item by ID (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-job-run-item.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-job-run-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffeb1255fbbf47b52110e706d56098505c38f1cc341df6a9b30e547a12da640e
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Item by ID (GET)

Get the details of a job run item by item ID.

## Resource


```nolang
/connect/flexible-hierarchies/job-run-items/${jobRunItemId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/job-run-items/1QOXX0000004ITMAA2
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`jobRunItemId`|String|ID of the job run item to get the details for.|Required|68.0|

## Response Body for GET

[Flexible Hierarchy Job Run Item Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-job-run-item.md)

