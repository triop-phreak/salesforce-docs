---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a12d78bd3d216720ae32bc6769a1f1055a7c52ccd40d959f2e210d1591f13bf9
title: Group Census Cost Impact before Policy Operation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/resources/connect-resources-insurance-group-census-price-comparisons.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-insurance-group-census-price-comparisons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2505fa1006f8ff997bd45232f969ae3dc3307a961f4f1abe9b1fd31ca2b40f9
products:
  - Insurance
---

# Group Census Cost Impact before Policy Operation (POST)

Compare the previous and the current cost for a group census for one member and its associated dependents, or the summary for the entire census, to view the impact of enrollment, adjustment, or renewal before it's finalized. The comparison can cover a single product category or all product categories. You can also compare plan attributes by using this API. By default, the API returns the price comparison details. Set `fetchAttributes` to `true` to retrieve plan attribute differences instead of price comparison details.

## Resource

`{censusId}` is a placeholder.


```nolang
/connect/insurance/group-censuses/{censusId}/price-comparisons
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/group-censuses/0rfxx000000001aEAA/price-comparisons
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`censusId`|String|ID of the group census to compare the prices for.|Required|68.0|

## Request Body for POST


[Insurance Price Comparison Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-insurance-price-comparison-input.md)

## Response Body for POST

[Price Comparison Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-price-comparison-output.md)

