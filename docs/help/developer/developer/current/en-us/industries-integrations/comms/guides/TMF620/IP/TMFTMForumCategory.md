---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eedd888d45cc31b95b06ca33082ea8923c28502839b2226eedbd8e381a267fbf
title: TMFTMForumCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumCategory.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumCategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4337050ed5fe16aff8c58e6a48576cccdc1970c4922847690d3bdbd46e1c033f
products:
  - Communications
---
# TMFTMForumCategory

This IP contains the GET Implementation for TMF620 Category.

## Input JSON

```@json
{
    "id": "432b3763-2233-65cd-8ba3-a67a035aab74"
}
```

## Output JSON

```@json
{
  "PageInfo": "Page 1 of 1",
  "PageSize": 50,
  "Result": {
    "id": "432b3763-2233-65cd-8ba3-a67a035aab74",
    "description": "A category to hold all available cloud service offers updated",
    "name": "GS0 Category996 updated",
    "isRoot": true,
    "lastUpdate": "2023-01-20T04:43:01.000+0000",
    "lifecycleStatus": "Active",
    "validFor": {
      "endDateTime": "2024-03-25T00:00:00.000+0000",
      "startDateTime": "2020-08-24T00:00:00.000+0000"
    },
    "href": "/services/apexrest/tmforum/productopenapi/v1/category/a0e5e000003boMeAAI",
    "@type": "Category",
    "subCategory": [
      {
        "id": "832cbb6c-7e9c-a2b8-98e1-dc018da2320a",
        "name": "Cloud Semhgrvices test98734 updated",
        "href": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e0000023U9uAAE",
        "@type": "Catalog"
      },
      {
        "id": "03ed94db-2d33-af8e-f785-deddd0d6657d",
        "name": "CloudStorage updated 1",
        "href": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003bfqlAAA",
        "@type": "Catalog"
      },
      {
        "id": "dba5604b-115b-ff1c-cb98-135b3073f037",
        "name": "GS0 Category009 updated",
        "href": "/services/data/v56.0/sobjects/vlocity_cmt__Catalog__c/a0e5e000003boMfAAI",
        "@type": "Catalog"
      }
    ],
    "productOffering": [
      {
        "href": "/services/data/v56.0/sobjects/Product2/01t5e000003gG0eAAE",
        "id": "edeafc77-336c-f915-bf13-78d65284de5c",
        "name": "50 GB Data Postpaid Addon",
        "@type": "ProductOffering"
      }
    ]
  }
}
```

## Usage

This IP calls the [TMFOpenAPICategoryService.invokeMethod](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPICategoryService.md) Apex method and the following Data Raptors:

- [TMFTMForumGetCategoryInputResponse](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformGetCatalogInputResponse.md)
- [TMFTMForumCategoryResponseTransform](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumCategoryResponseTransform.md)
