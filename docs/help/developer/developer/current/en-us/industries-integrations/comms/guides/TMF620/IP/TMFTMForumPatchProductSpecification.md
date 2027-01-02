---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d358b7da1a0aa576d2f84fd8f88dd02a7d7eae2e8738212018f9511d0b41d45f
title: TMFTMForumPatchProductSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumPatchProductSpecification.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumPatchProductSpecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f86bfc16a78bd4400a80a7677e7c6413cc1c686b30906a935d76a37414789ef
products:
  - Communications
---
# TMFTMForumPatchProductSpecification

This IP is used to invoke the TM Forum API to update a Product Specification.

## Input JSON

```@json
{
    "patch_id": "6be8ab7f-b6e7-f3f1-a3ff-255f7e9e465d",
    "name": "4G Router CFS",
    "description": "4G Router for B2B Internet Technical Product",
    "attachment": [
        {
            "url": "/servlet/servlet.FileDownload?file=0154x000000qUGEAA2",
            "name": "image 511",
            "description": "desc 4"
        }
    ]
}
```

## Output JSON

```@json
{
    "productSpecCharacteristic": [
        {
            "productSpecCharacteristicValue": [
                {
                    "valueType": "Text"
                }
            ],
            "valueType": "Text",
            "name": "TempAA-DC_ATT_CT_01",
            "displayName": "DC Connection Type",
            "description": "DC Connection Type : ",
            "configurable": false
        },
        {
            "productSpecCharacteristicValue": [
                {
                    "valueType": "Text"
                }
            ],
            "valueType": "Text",
            "name": "TempAA-DC_ATT_DC_01",
            "displayName": "DC Device Class",
            "description": "DC Device Class : ",
            "configurable": false
        }
    ],
    "bundledProductSpecification": [
        {
            "lifecycleStatus": "Inactive",
            "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/productSpecification/01t4x000004b9HNAAY",
            "name": "B2B Internet Shipping",
            "id": "97a2101b-48b3-7a04-9bf6-f396e215a126"
        }
    ],
    "attachment": [
        {
            "url": "/servlet/servlet.FileDownload?file=0154x000000qUGEAA2",
            "name": "image 511",
            "mimeType": "jpg",
            "id": "45a98076-919f-b001-3bf7-1939874629a7",
            "href": "/services/data/v57.0/sobjects/vlocity_cmt__VlocityAttachment__c/a1c4x000000sEvPAAU",
            "description": "desc 4"
        }
    ],
    "validFor": {
        "startDateTime": "2022-06-30T07:00:00.000+0000",
        "endDateTime": "2023-06-30T07:00:00.000+0000"
    },
    "version": "V1",
    "productNumber": "B2B_TECH_ROU_01",
    "name": "4G Router CFS",
    "lifecycleStatus": "Inactive",
    "lastUpdate": "2023-05-02T06:56:51.000+0000",
    "isBundle": false,
    "id": "6be8ab7f-b6e7-f3f1-a3ff-255f7e9e465d",
    "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/productSpecification/01t4x000004b9IAAAY",
    "description": "4G Router for B2B Internet Technical Product"
}
```

## Usage

This IP calls the following Data Raptors:

- [TMFTMForumProductSpecificationRequestTransform](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductSpecificationRequestTransform.md)
- [TMFTMForumProductSpecificationResponseTransform](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductSpecificationResponseTransform.md)
