---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0f64f2ca3b0ec463f7b4a1df9e5cd5b4d355af7f5e4d408efa1bbd63560b987
title: TMFTMForumProductOfferingPrice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/IP/TMFTMForumProductOfferingPrice.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumProductOfferingPrice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a350f1b270739bfa909d11c3bb0d4e3df29181ccdf53b2797a09e001c69530bb
products:
  - Communications
---
# TMFTMForumProductOfferingPrice

This IP contains the GET Implementation for TMF620 Product Offering Price.

## Input JSON

```@json
{
     "id": "08a3ba6c-3fa4-6bc7-af93-51622627b16f"
}
```

## Output JSON

```@json
{
    "PageInfo": "Page 1 of 1",
    "PageSize": 50,
    "Result": {
        "priceType": "Recurring",
        "recurringChargePeriodType": "Monthly",
        "price": {
            "unit": "USD",
            "value": 50.00000
        },
        "description": "This pricing describes the recurring charge for a firewall service that can be deployed in business customer premise.",
        "href": "/services/apexrest/vlocity_cmt/tmforum/productopenapi/v1/priceListEntry/a3B4x000001bRc7EAE",
        "id": "08a3ba6c-3fa4-6bc7-af93-51622627b16f",
        "lastUpdate": "2023-05-02T05:26:31.000+0000",
        "name": "08a3ba6c-3fa4-6bc7-af93-51622627b16f",
        "validFor": {
            "endDateTime": "2023-09-22T00:00:00.000+0000",
            "startDateTime": "2020-09-22T00:00:00.000+0000"
        },
        "lifecycleStatus": "true",
        "productOfferingTerm": [
            {
                "description": "12 month contract",
                "name": "12 Month",
                "duration": {
                    "amount": 12,
                    "units": "Month"
                },
                "validFor": {
                    "endDateTime": "2023-09-22T00:00:00.000+0000",
                    "startDateTime": "2020-09-22T16:42:23.000+0000"
                },
                "@type": "ProductOfferingTerm",
                "href": "/services/data/v57.0/sobjects/vlocity_cmt__Promotion__c/a3S4x000000o2mpEAA"
            }
        ]
    }
}
```

## Usage

This IP calls the following Data Raptors:

- [TMFTMForumGetProductOfferingPriceInput](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumGetProductOfferingPriceInput.md)
- [TMFTMForumGetProductOfferingPriceResult](https://developer.salesforce.com/docs/industries/communications/DR/TMFTMForumGetProductOfferingPriceResult.md)
