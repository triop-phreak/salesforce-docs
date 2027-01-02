---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ada57fc11c2022473b894f1f4f51028120828523f30f6843ac898d163a66c476
title: Medicare Product List (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resources-medicare-product-list.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resources-medicare-product-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d360dde27917e3edada2a3193f1ed3b9c241ccaa8d6ea189ce38259783b346d6
products:
  - Health
---

# Medicare Product List (POST)

Gets Medicare products filtered and ranked by medication and provider associations.

## Resource


```nolang
/connect/health/digital-health-insurance/medicare/product-list
```

## Available Version

68.0

## HTTP Methods

POST

## JSON example


```nolang
{
  "pageSize": 10,
  "offset": 0,
  "categoryId": "0ZGxx0000004C92GAE",
  "priceBookId": "01sxx0000005rZ3AAI",
  "medicationIds": [
    "2FIxx0000004CFUGA2"
  ],
  "providerIds": [
    "0cmxx0000000001AAA"
  ]
}
```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`category​Id`|String|CPQ catalog ID used to retrieve products. If not specified, products are retrieved from all catalogs.|Optional|
|`medication​Ids`|String[]|List of FormularyItem or Medication IDs used to filter products by covered medications.|Optional|
|`offset`|Integer|Zero-based offset for pagination. The default is 0. The first page starts at offset 0.|Optional|
|`page​Size`|Integer|Number of products to return per page. The default is 20. The maximum is 100.|Optional|
|`price​Book​Id`|String|Price book ID used to retrieve pricing information for products.|Optional|
|`provider​Ids`|String[]|List of HealthcareProvider IDs used to filter products by network providers.|Optional|

## Response Body for POST

[Medicare Product List Result](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-responses-medicare-product-list-result.md)

