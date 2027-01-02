---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b17b108c1352f85369fc33ca4d5e28d7cabd8c2872f8b42d569b1c4ebcf0ed4
title: Rating Options Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-rating-options-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-rating-options-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf93860d293e48f81de17cb35ad46bd2ecdba3361eb9c1548dab38b0b8751533
products:
  - Insurance
---

# Rating Options Input

Input representation details of rating service options.

## JSON Example


```nolang
{
  "ratingOptions": {
    "executeConfigurationRules": true,
    "executePricing": true,
    "returnContextJSON": true,
    "returnProductDetails": true
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`executeConfiguration​Rules`|Boolean|Indicates whether to execute configuration rules.|Optional|63.0|
|`executePricing`|Boolean|Indicates whether to execute pricing.|Optional|63.0|
|`pricingProcedure`|String|Name of the associated pricing procedure.<br/>This property is deprecated in API version 66.0 and later.|Optional|63.0|
|`returnContext​JSON`|Boolean|Indicates whether context details must be shown in the response (`true`) or not (`false`).|Optional|66.0|
|`returnProduct​Details`|Boolean|Indicates whether product details must be shown in the response (`true`) or not (`false`).|Optional|66.0|
|`returnRating​Results`|Boolean|Indicates whether rating results must be shown in the response (`true`) or not (`false`).|Optional|66.0|

