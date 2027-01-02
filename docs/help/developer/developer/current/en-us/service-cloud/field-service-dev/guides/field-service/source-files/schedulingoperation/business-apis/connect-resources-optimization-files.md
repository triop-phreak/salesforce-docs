---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a0e13a22367b695203e78675291b1a84539239e69aabd17ac7f0fff30bbec83
title: Fetch Optimization Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/schedulingoperation/business-apis/connect-resources-optimization-files.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-resources-optimization-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24c3fdf5ce045e67a1083245c9f460b5fc6d1725f755eaa96e1d0d8c14d15e18
products:
  - Field Service
---

# Fetch Optimization Files

Fetch the files generated for an optimization request in Enhanced Scheduling and Optimization.

This resource requires Field Service to be enabled for the org and requires the context user to have Field Service enabled.

## Resource

```nolang
/connect/field-service/scheduling-operations/fetchOptimizationFiles
```

## Resource Example

```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/field-service/scheduling-operations/fetchOptimizationFiles
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example

```nolang
{
  "optimizationRequestId": "0XxXX0000000001AAA"
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`optimizationRequestId`|String|ID of the optimization request for which to retrieve the generated files.|Required|66.0|

## Response Body for POST

[Fetch Files](https://developer.salesforce.com/docs/service/field-service-dev/guide/connect-responses-fetch-files.md)

