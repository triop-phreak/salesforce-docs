---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6710c790c7b408b0ba936a1632160c6542302c1324b475bb225ce3dd713414f7
title: Medicare Product List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-medicare-product-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-medicare-product-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab09539c4b66acc4264644e561d63db57a3e924ce23fac662f7815853aa9a36e
products:
  - Health
---

# Medicare Product List Input

The request payload containing medication and provider filters for the Medicare product list.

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

