---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cc30a77dfc238b156892641f09ee79a9dd329cae03c4c973b8bb04d9e033935
title: Product Classification Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-product-classification-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-product-classification-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 852ae92e1f2d2b7c1f3264ee2519a8ad59fac17fee9751cc12ed2ef7dedec671
products:
  - Revenue Cloud
---

# Product Classification Details Input

Input representation of the request to fetch details of product classification records, including their attributes and attribute categories.

**JSON Example**


```nolang
{
  "productClassificationIds": [
    "01txx0000006iFMAAY",
    "01txx0000006iGxAAY"
  ],
  "catalogSystems": [
    "epc"
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`catalogSystems`|String[]|Name of the catalog system. Valid value is `epc`—Enterprise Product Catalog.|Optional|66.0|
|`product​ClassificationIds`|String[]|List of product classification IDs for which you want to retrieve product details. In the `epc` catalog system, these values are the `Product2` record IDs.|Required|66.0|

