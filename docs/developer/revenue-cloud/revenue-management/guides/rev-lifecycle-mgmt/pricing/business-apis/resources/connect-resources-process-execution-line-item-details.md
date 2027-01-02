---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cc696ab10058da8d89b26c84ef879473918a13083a72fbe7d9be64a084ed294
title: Pricing Process Execution for Line Items (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-process-execution-line-item-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-process-execution-line-item-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39ba4f7c569c26934f95e9bf0800f807bbcaab395b8a44f9ea5022094d7ec44c
products:
  - Revenue Cloud
---

# Pricing Process Execution for Line Items (GET)

Get the pricing execution details for the line items of a pricing process by using the execution ID and execution type.

## Resource


```nolang
/connect/core-pricing/pricing-process-execution/lineitems/{executionId}/{executionType}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/pricing-process-execution/lineitems/{29646938297972}/{Pricing_Line}
```

## Available Version

63.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`executionId`|String|ID of the pricing process execution record.|Required|63.0|
|`executionType`|String|Type of the execution that's defined internally within the pricing API. Valid values are `Pricing_Line` or `Discovery_Line`.|Required|63.0|

## Response Body for GET

[Pricing Process Execution Details for Line Items](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-process-execution-line-item-details-get-output.md)

