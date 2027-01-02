---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7cc95e5a30ebc8de889a1400d31acb0ef9d2634405909d71b31402abdb2ec0f
title: API Execution Logs (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-execution-logs.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-execution-logs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e6e9d062ab6be219b5ad962e6846ab8c4074e3ba7519181dd6505371a0ea8f6
products:
  - Revenue Cloud
---

# API Execution Logs (GET)

Get the log details of a pricing API execution record by using the execution ID.

## Resource


```nolang
/connect/core-pricing/apiexecutionlogs/{executionId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/apiexecutionlogs/{29646938297972}
```

## Available Version

63.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`executionId`|String|ID of the pricing process execution record.|Required|63.0|

## Response Body for GET

[Pricing Execution Waterfall Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-api-execution-waterfall-response.md)

