---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 859fca1f95adb8321d50d15b6950178d8a3748ceb93f4905be900a2aae47633e
title: Benefits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-benefits-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-benefits-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 139b238b989d58c5d5949e605c11000a39bc65e55701a02eb9b22e43446e0a40
products:
  - Insurance
---

# Benefits

Output representation details of the plan benefits for an insurance policy coverage plan.

## JSON Example


```nolang
{
"benefits": [
  {
    "benefitId": "bft1",
    "benefitSequence": 1,
    "productId": "01tSG0000011yBFxxY",
    "productName": "Preventive Care",
    "productCompGrpId": "0y7SG0000000Q8zxxE",
    "productCompGgpName": "General plan information",
    "productCompGgpSequence": 1,
    "network": "First Network Tier",
    "attributes": [
      {
        "attributeDefinitionId": "0tjSG0000001embxxA",
        "name": "Copay",
        "value": 400,
        "sequence": 1,
        "keyHidden": false,
        "dataType": "Currency"
      },
      {
        "attributeDefinitionId": "0tjSG00000020yPxxQ",
        "name": "Deductible waiver",
        "value": "Deductible waived",
        "sequence": 2,
        "keyHidden": true,
        "dataType": "Text"
      },
      {
        "attributeDefinitionId": "0tjSG0000001YmMxxU",
        "name": "Notes",
        "value": "In network limitations apply.",
        "sequence": 2,
        "keyHidden": true,
        "dataType": "Text"
      }
    ]
  }
]
}
```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`benefitId`|String|ID of the Insurance Policy Coverage Benefit.|63.0|
|`benefitSequence`|String|Field sequence of the Insurance Policy Coverage Benefit.|63.0|
|`network`|String|Type of tier of the network.|63.0|
|`productId`|String|ID of the product.|63.0|
|`productCompGgpId`|String|ID of product component group.|63.0|
|`productCompGgpName`|String|Name of product component group.|63.0|
|`productCompGgpSequence`|String|Field sequence of the product component group.|63.0|
|`productName`|String|Name of the product.|63.0|
|`attributes`|[Attributes](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-benefits-attributes-output.md)|List of attributes of the plan benefits.|63.0|

