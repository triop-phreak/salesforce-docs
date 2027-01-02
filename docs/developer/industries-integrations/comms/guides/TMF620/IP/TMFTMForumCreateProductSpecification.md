---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f8517e7dbe722fcec0f4f41134611a98a4ff5f4f64d80278547553cc1ff04c3
title: TMFTMForumCreateProductSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumCreateProductSpecification.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumCreateProductSpecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bbe01f434f47dfea2c0c28b25ad9c7fea20366f4c7b61001c6a2db4f6d3bde8
products:
  - Communications
---
# TMFTMForumCreateProductSpecification

This IP is used to invoke the TM Forum API to create product specification.

## Input JSON

```@json
{
    "lastUpdate": "2023-03-10T13:31:30.000+0000",
    "lifecycleStatus": "Active",
    "name": "Add On Billing Item Spec",
    "productNumber": "TECH_B2B_BILL_ADD_ON_07",
    "version": "V1",
    "validFor": {
        "startDateTime": "2020-07-08T07:00:00.000+0000"
    },
    "bundledProductSpecification": [
        {
            "id": "7ddb15d5-57de-d8a8-ba29-5cd34ca621f6",
            "name": "B2B Mobile Billing CFS",
            "href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/productSpecification/01t4x000004b9EUAAY",
            "lifecycleStatus": "Active"
        }
    ]
}
```

## Output JSON

```@json
{
    "bundledProductSpecification": [
        {
            "lifecycleStatus": "Active",
            "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/productSpecification/01t4x000004b9EUAAY",
            "name": "B2B Mobile Billing CFS",
            "id": "7ddb15d5-57de-d8a8-ba29-5cd34ca621f6"
        }
    ],
    "validFor": {
        "startDateTime": "2020-07-08T07:00:00.000+0000"
    },
    "version": "V1",
    "productNumber": "TECH_B2B_BILL_ADD_ON_07",
    "name": "Add On Billing Item Spec",
    "lifecycleStatus": "Active",
    "lastUpdate": "2023-05-02T06:05:14.000+0000",
    "isBundle": false,
    "id": "f5da8c76-9bd3-f5a3-ffc1-6c6c56850671",
    "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/productSpecification/01t4x000004bH3BAAU"
}
```

## Usage

This IP calls the following Data Raptors:

- [TMFTMForumProductSpecificationRequestTransform](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductSpecificationRequestTransform.md)
- [TMFTMForumProductSpecificationResponseTransform](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductSpecificationResponseTransform.md)
