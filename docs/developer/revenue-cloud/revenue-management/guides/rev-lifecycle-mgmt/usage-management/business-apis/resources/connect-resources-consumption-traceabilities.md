---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bfbb9cab6ccf31f907d318eb4be381b78984fc2108bf622f9115d2d1b2eb84f
title: Consumption Traceabilities (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-consumption-traceabilities.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-consumption-traceabilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80056e8d95c742383fd6dd2a687ee9bd9ec770c2ee3eb2179aec3e51ccb2616f
products:
  - Revenue Cloud
---

# Consumption Traceabilities (POST)

Get a comprehensive breakdown of overage charges and resource drawdown, enabling you to view information that's applicable to specific invoice lines.

This API provides an automated, clear, and traceable breakdown of all charges with details of specific rates, tiers, and discounts.

## Resource


```nolang
/revenue/usage-management/consumption/actions/trace
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/usage-management/consumption/actions/trace
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "liableSummaryIds": [
    "1HG000000000001"
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`liableSummaryIds`|String[]|List of liable summary IDs to trace the consumption.|Required|66.0|

## Response Body for POST

[Consumption Traceabilities](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-consumption-traceabilities-output.md)

