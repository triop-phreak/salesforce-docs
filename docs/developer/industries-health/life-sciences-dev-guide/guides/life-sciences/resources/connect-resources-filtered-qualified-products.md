---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2efc0ffac1fa013bd0b685f53250f9c743f3af852601c8fec0e52a035c6f376
title: Filtered Qualified Products (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-filtered-qualified-products.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-filtered-qualified-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b839792022aa70de7940939508cf9c872177d7a2e236879e32fdc4d9fd972ac
products:
  - Life Sciences
---

# Filtered Qualified Products (POST)

Check whether the specified products qualify for a territory, and get the IDs of the products that do.

Pass the territory ID in the resource path and the product IDs in the request body. The request body is required, and `productList` must contain at least one product ID. To exclude products that are restricted for an account, pass that account ID in the request body. To check only one product type, pass a product filter.

For what makes a product qualify for a territory, see [Product Qualification](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/life-sciences-product-qualification-intro.md).

## Special Access Rules

The user must have the Life Sciences Cloud product feature `userHasProductFeatureLS4CE`.

## Resource


```nolang
/connect/life-sciences/filteredQualifiedProducts/${territoryId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/filteredQualifiedProducts/0Hhxx0000004C92AAE
```

## Available Version

64.0

## HTTP Methods

POST

## Path Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`territoryId`|String|The ID of the territory used to check the products.|Required|64.0|

## Request Body for POST

[Filtered Qualified Products Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-filtered-qualified-products-input.md)

## Response Body for POST

[Filtered Qualified Products](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-filtered-qualified-products-output.md)
