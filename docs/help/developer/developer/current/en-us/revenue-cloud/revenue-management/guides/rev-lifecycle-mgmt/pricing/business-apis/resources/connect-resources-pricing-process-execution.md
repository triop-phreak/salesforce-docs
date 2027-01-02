---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f971db86f7809b31f775619829130c11d612f2c5943e3e85116225b7a81d9a4b
title: Pricing Process Execution (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-pricing-process-execution.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-pricing-process-execution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d272e72b315e56eaa5c1db1ef15ca38bfcd3554b5393388133fad63259e52eeb
products:
  - Revenue Cloud
---

# Pricing Process Execution (GET)

Get the execution details of a pricing process by using the execution ID.

## Resource


```nolang
/connect/core-pricing/pricing-process-execution/{executionId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/pricing-process-execution/{29646938297972}
```

## Available Version

63.0

## HTTP Methods

GET

## Path Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`executionId`|String|ID of the pricing process execution record. The ID is generated each time a pricing process is executed.|Required|63.0|

## Query Parameter for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`executionType`|String|Type of execution that's defined internally within the pricing API. Valid values are `API_Execution`, `Discovery`—Discovery procedure, `Discovery_Line`—Discovery procedure for the line items, `Pricing`—Pricing procedure, or `Pricing_Line`—Pricing procedure for the line items. If the `executionType` parameter isn't specified, the API retrieves records for all the execution types that are associated with the specified execution ID.|Optional|63.0|

## Response Body for GET

[Pricing Process Execution Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-process-execution-get-output.md)

