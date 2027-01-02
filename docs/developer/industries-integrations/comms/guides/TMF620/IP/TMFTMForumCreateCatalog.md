---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7deebdb5a21a25a4b3b9d5353fb57cc6b5fb511b5723a7df366c83479dee271d
title: TMFTMForumCreateCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumCreateCatalog.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumCreateCatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43067cfcc7e85acb80ed1e2c5c25f42c2dbb148bbe2d15e66d57500d3ce5f474
products:
  - Communications
---
# TMFTMForumCreateCatalog

This IP is used to invoke the TM Forum API to create a catalog.

## Input JSON

```@json
{
    "name": "Cloud Services retest 1",
    "description": "A category to hold all available cloud service offers",
    "validFor": {
        "startDateTime": "2020-08-24T00:00:00Z",
        "endDateTime": "2024-03-25T00:00:00Z"
    },
    "lifecycleStatus": "Active",
    "@type": "Catalog",
    "relatedParty": [
        {
            "id": "CD451791",
            "name": "Test Sh1",
            "@type": "RelatedParty"
        }
    ]
}
```

## Output JSON

```@json
{
    "validFor": {
        "startDateTime": "2020-08-24T00:00:00.000+0000",
        "endDateTime": "2024-03-25T00:00:00.000+0000"
    },
    "relatedParty": [
        {
            "name": "Test Sh1",
            "id": "CD451791"
        }
    ],
    "name": "Cloud Services retest 1",
    "lifecycleStatus": true,
    "isRoot": false,
    "id": "50f6beb0-acb2-b99c-4cbf-c673334ad2a6",
    "description": "A category to hold all available cloud service offers",
    "@referredType": "vlocity_cmt__Catalog__c",
    "statusCode": "201"
}
```

## Usage

This IP calls the [TMFOpenAPICatalogService.invokeMethod](https://developer.salesforce.com/docs/industries/communications/apex/TMFOpenAPICatalogService.md) Apex method and the following Data Raptors:

- [TMFTMForumGetDefaultPriceList](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumGetDefaultPriceList.md)
- [TMFTMForumTransformCatalogRequest](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformCatalogRequest.md)
- [TMFTMForumTransformCatalogResponse](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumTransformCatalogResponse.md)
