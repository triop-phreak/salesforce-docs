---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d805cb138a3444aa8c9e41c7e304957787ac3613505796d041bfeb7c4997b5f7
title: TMFTMForumProductOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumProductOffering.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumProductOffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32821b0be25d6b0fa77acf84615b04c51135db98ffcbc1c4a9d77d382fa8f147
products:
  - Communications
---
# TMFTMForumProductOffering

This VIP contains the GET Implementation for TMF620 ProductOffering.

## Input JSON

```@json
{
     "id": "1d2946de-28c5-22ff-cbce-b677b27bc289"
}
```

## Output JSON

```@json
{
    "PageInfo": "Page 1 of 1",
    "PageSize": 50,
    "result": {
        "description": "Add On 2 GB 30 Days",
        "href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/productOffering/01t4x000004b9EeAAI",
        "id": "1d2946de-28c5-22ff-cbce-b677b27bc289",
        "isSellable": true,
        "lastUpdate": "2023-03-10T13:33:26.000+0000",
        "lifecycleStatus": "Active",
        "name": "2 GB 30 Days",
        "productNumber": "VPL_OFFERING_2_GB_30_DAYS",
        "version": "V1",
        "bundledProductOffering": [
            {
                "lastUpdate": "2023-03-10T13:33:26.000+0000"
            }
        ],
        "productOfferingPrice": [
            {
                "version": "V1",
                "priceType": "Recurring",
                "recurringChargePeriod": "Monthly",
                "unitOfMeasure": "EUR",
                "price": {
                    "amount": "10.00000",
                    "unit": "EUR"
                },
                "description": "10",
                "href": "/services/data/v57.0/sobjects/vlocity_cmt__PriceListEntry__c/a3B4x000001bRc2EAE",
                "name": "7c43a8fe-7e43-d14e-6d17-830005af4a80",
                "validFor": {
                    "startDateTime": "2020-08-01T03:00:00.000+0000"
                }
            },
            {
                "version": "V1",
                "priceType": "One-time",
                "unitOfMeasure": "EUR",
                "price": {
                    "amount": "10.00000",
                    "unit": "EUR"
                },
                "description": "One Time Std Price",
                "href": "/services/data/v57.0/sobjects/vlocity_cmt__PriceListEntry__c/a3B4x000001bRc3EAE",
                "name": "126e8f90-81ea-615d-6bf0-723fad00445b",
                "validFor": {
                    "endDateTime": "2099-01-01T00:00:00.000+0000",
                    "startDateTime": "2019-01-01T00:00:00.000+0000"
                }
            }
        ],
        "prodSpecCharValueUse": [
            {
                "configurable": false,
                "description": "Balance : Balance",
                "displayName": "Balance",
                "name": "CLONED_01t5e0000028nWHAAY_VPL_ATTR_BALANCE",
                "valueType": "Number",
                "productSpecCharacteristicValue": [
                    {
                        "valueType": "Number"
                    }
                ]
            },
            {
                "configurable": true,
                "description": "Data : Data",
                "displayName": "Data",
                "name": "CLONED_01t5e0000028nWHAAY_VPL_ATTR_DATA",
                "valueType": "Text",
                "productSpecCharacteristicValue": [
                    {
                        "valueType": "Text"
                    }
                ]
            },
            {
                "configurable": true,
                "description": "Tangible : ",
                "displayName": "Tangible",
                "name": "TempAA-VPL_ATTR_TANGIBLE",
                "valueType": "Checkbox",
                "productSpecCharacteristicValue": [
                    {
                        "valueType": "Checkbox"
                    }
                ]
            }
        ]
    }
}
```
