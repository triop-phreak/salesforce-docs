---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6779be371ba614821f2e3bb667ca9019d5f267797c66ce88a3fa0785334b74c2
title: Filtered Qualified Products Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-filtered-qualified-products-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-filtered-qualified-products-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92cd025b67942276ef13d73ad093755c435fa2281ad67ea35886e6b425fae0ef
products:
  - Life Sciences
---

# Filtered Qualified Products Input

Request body for checking whether the specified products qualify for a territory.

## JSON example


```nolang
{
  "productList": [
    "01txx0000006i7PAAQ",
    "01txx0000006i7QAAQ",
    "01txx0000006i7IAAQ"
  ],
  "filteredQualifiedProductsUserContext": {
    "accountId": "001xx000003GZHgAAO"
  },
  "productFilter": {
    "productType": "Product2"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`filteredQualifiedProductsUserContext`|[Filtered Qualified Products User Context Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-filtered-qualified-products-user-context-input.md)|The account for which product qualification for the territory is verified. If you include this property, include `accountId`.|Optional|64.0|
|`productFilter`|[Qualified Products Filter Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-qualified-products-filter-input.md)|Filters the qualified products. If you omit this property, the results aren't filtered further.|Optional|69.0|
|`productList`|String[]|The IDs of the products to check for the territory. Include at least one product ID. You can pass up to 100 product IDs. An admin can raise the maximum to 4,000 with the `MaxProductFilterAllowed` org value.|Required|64.0|
