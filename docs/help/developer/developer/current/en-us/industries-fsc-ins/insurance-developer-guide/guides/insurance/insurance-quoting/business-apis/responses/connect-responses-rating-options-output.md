---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 877a33853ecd8a6f62bf37335347261184c575bc1bc094cefccbae14e8e6c368
title: Rating Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-rating-options-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rating-options-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cba4f5dea681f95983c9bcfc963065702ca22efa8997445a45726c38175b4d4f
products:
  - Insurance
---

# Rating Options

Output representation of the rating options that are returned in the response.

## JSON Example


```nolang
{
  "executeConfigurationRules": true,
  "executePricing": true,
  "returnContextJSON": true,
  "returnProductDetails": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`executeConfiguration​Rules`|Boolean|Indicates whether to execute the configuration rules (`true`) or not (`false`).|Big, 66.0|66.0|
|`executePricing`|Boolean|Indicates whether to execute the pricing (`true`) or not (`false`).|Big, 66.0|66.0|
|`returnContext​JSON`|Boolean|Indicates whether to return the context JSON (`true`) or not (`false`).|Big, 66.0|66.0|
|`returnProduct​Details`|Boolean|Indicates whether to return the product details (`true`) or not (`false`).|Big, 66.0|66.0|

