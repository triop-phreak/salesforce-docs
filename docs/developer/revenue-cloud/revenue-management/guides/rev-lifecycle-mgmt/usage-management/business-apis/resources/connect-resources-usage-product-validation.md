---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 412b724e854a58d85f8f1a3325cf239dc002807114441d28cb5504ed00da96d0
title: Usage Product Validation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-usage-product-validation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-usage-product-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4663fb6dae9efcf91685a947261b1a0c0a3180c42526cf17b9cfeb7ac76729e
products:
  - Revenue Cloud
---

# Usage Product Validation (POST)

Validate cross-object relationships and business rules for usage-based products.

This API returns validation results with errors and warnings.

## Resource


```nolang
/revenue/usage-management/usage-products/actions/validate
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/revenue/usage-management/usage-products/actions/validate
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "productIds": [
    "01txx0000006i2gAAA",
    "01txx0000006j2gAAA"
  ],
  "startDate": "2024-01-01T00:00:00Z",
  "endDate": "2024-12-31T23:59:59Z"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productIds`|String[]|List of product IDs to be validated. The maximum limit is `10` valid product IDs.|Required|66.0|
|`startDate`|String|Start date of the date range in which all active records are validated.|Optional|66.0|
|`endDate`|String|End date of the date range in which all active records are validated.|Optional|66.0|

## Response Body for POST

[Usage Product Validation](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-usage-product-validation-output.md)

