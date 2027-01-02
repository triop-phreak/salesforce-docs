---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78491804a63bf5cfde00aad0cf424912b2b25fe3f8c83fd09366fece0066e578
title: Usage Product Activation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/requests/connect-requests-usage-activation-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-usage-activation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1850c338a25787b56447ae272d12d85448f0ed710b7742f02786cf05efa60b9
products:
  - Revenue Cloud
---

# Usage Product Activation Input

Input representation of a usage product activation request.

## JSON Example


```nolang
{
  "shouldValidateProductSetup": false,
  "activationRequests": [
    {
      "productId": "01txx0000006i2gAAA",
      "usageResourceIds": [
        "0hUxx000000001",
        "0hUxx000000002"
      ]
    }
  ]
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`activation​Requests`|[Usage Activation Request Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-usage-activation-request-input.md)[]|List of activation requests. Each entry identifies a product and the usage resources to activate for that product. This list accepts only one entry. If you include more, the API returns the `MAX_LIMIT_EXCEEDED` error.|Required|67.0|
|`shouldValidate​ProductSetup`|Boolean|Indicates whether to run product setup validation before activation (`true`) or not (`false`). The default value is `true`.|Optional|67.0|

