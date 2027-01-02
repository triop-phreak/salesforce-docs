---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52b2c609dfc7bdfd90adc86e5439bc2d03bff1a327f3866664561d7566566f32
title: Qualified Products (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-qualified-products.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-qualified-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49f7634f490d38875939f4f58f11d7da29d22464c37c772a48680a3af7390744
products:
  - Life Sciences
---

# Qualified Products (POST)

Get the IDs of the products that qualify for a territory.

Pass the territory ID in the resource path. To return the products that qualify for specific accounts, pass those account IDs in the request body. Products that are restricted for an account are omitted from that account's list. They remain in `qualifiedProductIds`. To return only one product type, pass a product filter. If you omit the request body, the API returns the products that qualify for the territory and doesn't check account restrictions.

For what makes a product qualify for a territory, see [Product Qualification](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/life-sciences-product-qualification-intro.md).

## Special Access Rules

The user must have the Life Sciences Cloud product feature `userHasProductFeatureLS4CE`.

## Resource


```nolang
/connect/life-sciences/qualifiedProducts/${territoryId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/qualifiedProducts/0Hhxx0000004C92AAE
```

## Available Version

64.0

## HTTP Methods

POST

## Path Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`territoryId`|String|The ID of the territory used to retrieve the products that qualify for the territory.|Required|64.0|

## Request Body for POST

[Qualified Products Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-qualified-products-input.md)

## Response Body for POST

[Qualified Products](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-qualified-products-output.md)
