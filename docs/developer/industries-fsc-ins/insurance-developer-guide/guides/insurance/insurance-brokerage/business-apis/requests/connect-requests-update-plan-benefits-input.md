---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbb96aec0c7733c3c3e9af8fee04937c8ceb496bfa79482de6ac946ac043d515
title: Update Plan Benefit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-update-plan-benefits-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-update-plan-benefits-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cb1d150e0530f6c0adcaeace552d58cce6d99e9e46a848dc0dda2f9b89a9b5c
products:
  - Insurance
---

# Update Plan Benefit Input

Update Insurance Policy Coverage Networks and Insurance Policy Coverage Benefits by using the ID of an Insurance Policy Coverage.

## JSON Example


```javascript
{
    "networks": [
        {
            "networkId": "1HXSG0000002xxxxAM",
            "name": "Preferred Network Updated"
        },
        {
            "networkId": "1HXSG0000002xxxxA2",
            "name": "In Network Updated"
        },
        {
            "network": "Third Network Tier",
            "name": "Out Network"
        }
    ],
    "benefits": [
        {
            "benefitId": "1HSSG0000005Ws7xxE",
            "productId": "01tSG0000011yBFxxY",
            "productCompGgpId": "0y7SG0000000ZiXxxU",
            "productName": "Chiropractic Care",
            "attributes": [
                {
                    "covBnftAttrId": "1HYSG00000002GPxxY",
                    "attributeDefinitionId": "0tjSG0000001embxxA",
                    "name": "Copay",
                    "value": 311
                },
                {
                    "covBnftAttrId": "1HYSG00000002GQxxY",
                    "attributeDefinitionId": "0tjSG0000001YmMxxU",
                    "name": "Notes",
                    "value": "Preferred network limitations apply."
                }
            ]
        }
    ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`benefits`|[Benefits Input []](connect-requests-plan-benefit-update-input.md)|The benefits of the Insurance Plan Coverage.|Optional|63.0|
|`networks`|[Networks Input []](connect-requests-update-plan-benefit-network.md)|The list of networks.|Optional|63.0|

