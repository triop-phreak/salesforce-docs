---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8182475b67c933ee7a3807c05aa9bbe0a77f0fda4ee9400b46a984511b1b2c6b
title: Qualified Products Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-qualified-products-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-qualified-products-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe96dfe6e44fa6ab4eedbaebf28ca21f1cf96100a9303287246af3abc793bc1c
products:
  - Life Sciences
---

# Qualified Products Input

Request body for getting the products that qualify for a territory.

## JSON example


```nolang
{
  "qualifiedProductsUserContext": {
    "accountList": [
      "001xx000003GZ9bAAG",
      "001xx000003GZBDAA4"
    ]
  },
  "productFilter": {
    "productType": "LifeSciMarketableProduct"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productFilter`|[Qualified Products Filter Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-qualified-products-filter-input.md)|Filters the qualified products. If you omit this property, the results aren't filtered further.|Optional|69.0|
|`qualifiedProductsUserContext`|[Qualified Products User Context Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-qualified-products-user-context-input.md)|The accounts for which product qualification for the territory is verified. Omit this property to return the products that qualify for the territory without checking account restrictions. If you include this property, include `accountList`.|Optional|64.0|
