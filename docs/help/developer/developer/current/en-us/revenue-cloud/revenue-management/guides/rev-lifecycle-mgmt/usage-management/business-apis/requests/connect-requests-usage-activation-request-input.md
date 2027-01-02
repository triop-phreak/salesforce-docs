---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcd68ea34744709ba52dd79828cd8519396d469b50277efaee334811fcb9a4b8
title: Usage Activation Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/requests/connect-requests-usage-activation-request-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-usage-activation-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e71e078241d4268a2d9f0ce68fe9b23d8e59f521b3ac368d5d74bdc432f5e3df
products:
  - Revenue Cloud
---

# Usage Activation Request Input

Input representation for a single product entry in a usage product activation request. Each entry identifies one product and the usage resources to activate for that product.

## JSON Example


```nolang
{
  "productId": "01txx0000006i2gAAA",
  "usageResourceIds": [
    "0hUxx000000001",
    "0hUxx000000002"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`product​Id`|String|ID of the Product2 record whose associated usage records are activated.|Required|67.0|
|`usage​Resource​Ids`|String[]|List of usage resource IDs to activate for the given product. The activation extends to all design-time records linked to these resources, such as product usage grants, usage policies, units of measure, units of measure classes, and rate card entries. If this property is empty or omitted, all usage records associated with the given product are activated.|Optional|67.0|

