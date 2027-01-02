---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98e7fe82f97f6eaa4a1415319057f95ba116fd3c6ce6ceef72112dc92f885bfb
title: TMFTMForumProductSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumProductSpecification.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumProductSpecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa0d66923ea1566c74e3a0102b9fdfca97875b0b09adf625083f10fef112835e
products:
  - Communications
---
# TMFTMForumProductSpecification

This IP contains the GET Implementation for TMF620 Product Specification.

## Input JSON

```@json
{
     "id": "6be8ab7f-b6e7-f3f1-a3ff-255f7e9e465d"
}
```

## Output JSON

```@json
{
    "PageInfo": "Page 1 of 1",
    "PageSize": 50,
    "result": {
        "description": "4G Router for B2B Internet Technical Product",
        "href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/productSpecification/01t4x000004b9IAAAY",
        "id": "6be8ab7f-b6e7-f3f1-a3ff-255f7e9e465d",
        "isBundle": false,
        "lastUpdate": "2023-04-26T16:14:53.000+0000",
        "lifecycleStatus": "Inactive",
        "name": "4G Router CFS",
        "productNumber": "B2B_TECH_ROU_01",
        "version": "V1",
        "validFor": {
            "endDateTime": "2023-06-30T07:00:00.000+0000",
            "startDateTime": "2022-06-30T07:00:00.000+0000"
        },
        "bundledProductSpecification": [
            {
                "id": "97a2101b-48b3-7a04-9bf6-f396e215a126",
                "name": "B2B Internet Shipping",
                "href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/productSpecification/01t4x000004b9HNAAY",
                "lifecycleStatus": "Inactive"
            }
        ],
        "productSpecCharacteristic": [
            {
                "configurable": false,
                "description": "DC Connection Type : ",
                "displayName": "DC Connection Type",
                "name": "TempAA-DC_ATT_CT_01",
                "valueType": "Text",
                "productSpecCharacteristicValue": [
                    {
                        "valueType": "Text"
                    }
                ]
            },
            {
                "configurable": false,
                "description": "DC Device Class : ",
                "displayName": "DC Device Class",
                "name": "TempAA-DC_ATT_DC_01",
                "valueType": "Text",
                "productSpecCharacteristicValue": [
                    {
                        "valueType": "Text"
                    }
                ]
            }
        ]
    }
}
```
