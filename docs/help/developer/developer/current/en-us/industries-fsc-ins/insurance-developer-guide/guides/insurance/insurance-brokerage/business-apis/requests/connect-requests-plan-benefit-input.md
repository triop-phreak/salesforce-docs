---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90bd3f7cd03ab38398b004c77123e8c4b5ec2385ba3c20287c7ca4573d1c8a52
title: Plan Benefit Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-plan-benefit-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-plan-benefit-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebf1d14c368e520f8d36876b77fb06125ee25221d16135c7dc3f30bcc6673763
products:
  - Insurance
---

# Plan Benefit Input

Represents details of the plan benefits for an Insurance Policy Coverage.

## JSON Example


```javascript
{
    "networks": [
        {
            "network": "First Network Tier",
            "name": "Preferred Network"
        },
        {
            "network": "Second Network Tier",
            "name": "In Network"
        }
    ],
    "benefits": [
        {
            "productId": "01tSG0000011yBFxxY",
            "productCompGgpId": "0y7SG0000000ZiXxxU",
            "productName": "Chiropractic Care",
            "network": "First Network Tier",
            "attributes": [
                {
                    "attributeDefinitionId": "0tjSG0000001embxxA",
                    "name": "Copay",
                    "value": 311
                },
                {
                    "attributeDefinitionId": "0tjSG0000001YmMxxU",
                    "name": "Deductible",
                    "value": "100"
                }
            ]
        }
    ]
}
```

|Name|Type|Descriptions|Required or Optional|Available Version|
|----|----|------------|--------------------|-----------------|
|`attributes`|[Benefit Attributes](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-plan-benefit-attribute-input.md)|List of benefit attributes.|Optional|63.0|
|`network`|String|The tier type of the network.|Optional|63.0|
|`networks`|[Networks](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-update-plan-benefit-network.md)|Insurance Policy Coverage Networks for creating plan benefits.|Required|63.0|
|`productCompGgpId`|String|ID of product component group.|Optional|63.0|
|`productId`|String|ID of the product.|Required|63.0|
|`productName`|String|Name of the product.|Optional|63.0|

## Properties

|Name|Type|Descriptions|Required or Optional|Available Version|
|----|----|------------|--------------------|-----------------|
|`attributes`|[Benefit Attributes](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-plan-benefit-attribute-input.md)|List of benefit attributes.|Optional|63.0|
|`network`|String|The tier type of the network.|Optional|63.0|
|`networks`|[Networks](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-update-plan-benefit-network.md)|Insurance Policy Coverage Networks for creating plan benefits.|Required|63.0|
|`productCompGgpId`|String|ID of product component group.|Optional|63.0|
|`productId`|String|ID of the product.|Required|63.0|
|`productName`|String|Name of the product.|Optional|63.0|

