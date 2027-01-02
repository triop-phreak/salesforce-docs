---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f178430cd2b1c1c12042bedf5583d304ecedd0222cf40033d454e131035eef9
title: Usage Product Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/requests/connect-requests-usage-product-validation-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-usage-product-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3f8a21932a9cf7c6f174f51b1084dac05a9ba13d454c2db3299324f60ae907a
products:
  - Revenue Cloud
---

# Usage Product Validation Input

Input representation of the usage product validation request.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productIds`|String[]|List of product IDs to be validated. The maximum limit is `10` valid product IDs.|Required|66.0|
|`startDate`|String|Start date of the date range in which all active records are validated.|Optional|66.0|
|`endDate`|String|End date of the date range in which all active records are validated.|Optional|66.0|

