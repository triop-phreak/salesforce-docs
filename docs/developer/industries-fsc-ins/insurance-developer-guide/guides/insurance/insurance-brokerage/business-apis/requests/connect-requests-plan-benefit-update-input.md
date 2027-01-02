---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 006e0c55b38569b236ae10509d5fba93e8451322f8912d9c3de410680c6eefe1
title: Plan Benefit Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-plan-benefit-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-plan-benefit-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daea707a8f60b29b56e0b3f24d46e054e75af24c99a2fd9883c28b0c014e92d4
products:
  - Insurance
---

# Plan Benefit Update Input

Represents details of the plan benefits for an Insurance Policy Coverage.

## JSON Example


```nolang
{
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
|`benefitId`|String|ID of the Insurance Policy Coverage Benefit.|Required|63.0|
|`productId`|String|ID of the product.|Optional|63.0|
|`productCompGgpId`|String|ID of product component group|Optional|63.0|
|`productName`|String|Name of the product.|Optional|63.0|
|`network`|String|The tier type of the network.|Optional|63.0|
|`attributes`|String|List of attributes.|Optional|63.0|
|`covBnftAttrId`|String|ID of Insurance Policy Coverage Benefit Attribute.|Required|63.0|
|`name`|String|Name of the attribute.|Optional|63.0|
|`value`|String|Value of the attribute.|Optional|63.0|
|`attributeDefinitionId`|String|ID of the Attribute Definition.|Optional|63.0|

