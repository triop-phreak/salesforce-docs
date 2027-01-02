---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb1e756273c02b9782ddbe45243650d486c702d56e0b86a56d44e741f1a97d0c
title: Plan Benefits Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-get-plan-benefits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-get-plan-benefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39a9e88d6c502979819cdb04873bbd1a58cffc389d79188fd68a1386da4c7131
products:
  - Insurance
---

# Plan Benefits Details

Output representation details of the insurance policy benefits.

## JSON Example


```nolang
{
  "isSuccess": true,
  "errors": [],
  "networks": [
    {
      "id": "n1",
      "network": "FIRST_NETWORK_TIER",
      "name": "Preferred Network",
      "sequence": 1
    },
    {
      "id": "n2",
      "network": "SECOND_NETWORK_TIER",
      "name": "In Network",
      "sequence": 2
    }
  ],
  "benefits": [
    {
      "benefitId": "bft1",
      "benefitSequence": 1,
      "productId": "01tSG0000011yBFYAY",
      "productName": "Preventive Care",
      "productCompGrpId": "0y7SG0000000Q8zYAE",
      "productCompGgpName": "General plan information",
      "productCompGgpSequence": 1,
      "network": "First Network Tier",
      "attributes": [
        {
          "attributeDefinitionId": "0tjSG0000001embYAA",
          "name": "Copay",
          "value": 400,
          "sequence": 1,
          "keyHidden": false,
          "dataType": "Currency"
        },
        {
          "attributeDefinitionId": "0tjSG00000020yPYAQ",
          "name": "Deductible waiver",
          "value": "Deductible waived",
          "sequence": 2,
          "keyHidden": true,
          "dataType": "Text"
        },
        {
          "attributeDefinitionId": "0tjSG0000001YmMYAU",
          "name": "Notes",
          "value": "In network limitations apply.",
          "sequence": 2,
          "keyHidden": true,
          "dataType": "Text"
        }
      ],
      "combinedValue": "Copay $400 | Deductible waived | In network limitations apply."
    }
  ]
}
     
```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`attributes`|[Benefit Attributes](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-plan-benefit-create-attributes.md)|List of attributes.|63.0|
|`benefits`|[Benefits](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-benefits-output.md)|Details of the plan benefit.|63.0|
|`combinedValue`|String|Combined value of the Insurance Policy Coverage Benefit Attribute for a benefit.|63.0|
|`errors`|List|List of errors.|63.0|
|`isSuccess`|Boolean|Boolean to determine whether it was success or failure.|63.0|
|`network`|String|The tier type of the network.|63.0|
|`networks`|[Networks](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-network-input.md)|Insurance Policy Coverage Networks for creating plan benefits.|63.0|
|`productCompGgpId`|String|ID of product component group|63.0|
|`productId`|String|ID of the product.|63.0|
|`productName`|String|Name of the product.|63.0|

