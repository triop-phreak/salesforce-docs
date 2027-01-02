---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cca714341b13a552c8f513bd5574dff0d7234d0a4663f9f9194fcafd4d163a8b
title: Price Comparison Attribute Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-price-comparison-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-price-comparison-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66f5c616921b6e50e05710cd9ce264ed55b0e9f56b921ccfbbc2754fadf5daff
products:
  - Insurance
---

# Price Comparison Attribute Details

Output representation of the details of a single plan or coverage attribute, such as copay or coinsurance, that's returned with a price comparison node. Attributes are returned only when the request sets `fetchAttributes` to `true`.

## JSON Example


```nolang
{
  "name": "copay",
  "type": "Currency",
  "value": "$100"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`name`|String|Name of the attribute, such as `copay` or `coinsurance`.|Small, 68.0|68.0|
|`type`|String|Data type of the attribute value, such as `Currency` or `Percent`.|Small, 68.0|68.0|
|`value`|String|Value of the attribute, formatted for display, such as `$100` or `10%`.|Small, 68.0|68.0|

