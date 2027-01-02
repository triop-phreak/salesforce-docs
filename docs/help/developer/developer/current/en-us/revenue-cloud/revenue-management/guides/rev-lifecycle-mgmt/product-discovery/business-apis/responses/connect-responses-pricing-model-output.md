---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efd2c371c2ba37a7e6deebe5ada8ba6c800a4d9cf443e6f8cea4311db5a7aa53
title: Pricing Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-pricing-model-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-model-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e06394e9c32a4ef1c30aaa2135ccda1dc6ad69eeef05aa49b0a7ba27efa4c3bb
products:
  - Revenue Cloud
---

# Pricing Model

Output representation of the details of the pricing model.

## JSON Example


```nolang
{
  "pricingModel": {
    "id": "0jPSG000000Avcv2AC",
    "name": "One Time",
    "pricingModelType": "OneTime"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`frequency`|String|Details about the frequency of recurrence of the pricing model.|Small, 67.0|67.0|
|`id`|String|ID of the pricing model.|Small, 67.0|67.0|
|`name`|String|Name of the pricing model.|Small, 67.0|67.0|
|`occurrence`|Integer|Details about the number of occurrences of the pricing model.|Small, 67.0|67.0|
|`pricingModelType`|String|Type of the pricing model.|Small, 67.0|67.0|
|`unitOfMeasure`|String|Unit of measure for the pricing model.|Small, 67.0|67.0|

