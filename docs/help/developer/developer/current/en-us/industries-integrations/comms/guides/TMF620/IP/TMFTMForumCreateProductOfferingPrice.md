---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b674f5fe81c4c0412952e2bb915279e30fe2b48292fd83e428fbdfb41b6fc8d1
title: TMFTMForumCreateProductOfferingPrice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumCreateProductOfferingPrice.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumCreateProductOfferingPrice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdc624d7be0ac63565ffe650d430b192e7adb2a91a5e46fb1dd6856e054c06bc
products:
  - Communications
---
# TMFTMForumCreateProductOfferingPrice

This IP is used to invoke the TM Forum API to create a Product Offering Price.

## Input JSON

```@json
{
    "name": "demo pricing",
    "description": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
    "validFor": {
        "startDateTime": "2020-09-22T00:00:00Z",
        "endDateTime": "2023-09-22T00:00:00Z"
    },
    "lifecycleStatus": "Active",
    "priceType": "Recurring",
    "recurringChargePeriodType": "Monthly",
    "price": {
        "unit": "USD",
        "value": 50
    },
    "productOfferingTerm": [
        {
            "name": "12 Month",
            "description": "12 month contract",
            "duration": {
                "amount": 12,
                "units": "Month"
            },
            "validFor": {
                "startDateTime": "2020-09-22T16:42:23.0Z",
                "endDateTime": "2023-09-22T00:00:00.0Z"
            }
        }
    ]
}
```

## Output JSON

```@json
{
    "productOfferingTerm": [
        {
            "href": "/services/data/v57.0/sobjects/vlocity_cmt__Promotion__c/a3S4x000000o2muEAA",
            "@type": "ProductOfferingTerm",
            "validFor": {
                "startDateTime": "2020-09-22T16:42:23.000+0000",
                "endDateTime": "2023-09-22T00:00:00.000+0000"
            },
            "duration": {
                "units": "Month",
                "amount": 12
            },
            "name": "12 Month",
            "description": "12 month contract"
        }
    ],
    "lifecycleStatus": "false",
    "validFor": {
        "startDateTime": "2020-09-22T00:00:00.000+0000",
        "endDateTime": "2023-09-22T00:00:00.000+0000"
    },
    "name": "demo pricing",
    "lastUpdate": "2023-05-02T06:09:42.000+0000",
    "id": "86b73e5e-1166-9e69-a21e-b382be310fb1",
    "href": "/services/apexrest/%vlocity_namespace%/tmforum/productopenapi/v1/priceListEntry/a3B4x000001bUyQEAU",
    "description": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
    "price": {
        "value": 50.00000,
        "unit": "USD"
    },
    "recurringChargePeriodType": "Monthly",
    "priceType": "Recurring"
}
```

## Usage

This IP calls the following Data Raptors:

- [TMFTMForumProductOfferingPriceInput](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumProductOfferingPriceInput.md)
- [TMFTMForumGetProductOfferingPriceResult](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumGetProductOfferingPriceResult.md)
