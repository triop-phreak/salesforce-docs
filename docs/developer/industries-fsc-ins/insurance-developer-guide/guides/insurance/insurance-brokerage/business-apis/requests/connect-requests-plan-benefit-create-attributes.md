---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc7971f63d41d34f48b9f24a231a7a811468f45efa53d4a0570ab8e066d9695a
title: Plan Benefits Attribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-plan-benefit-create-attributes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-plan-benefit-create-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 027d328b9eae1fbc94b63aae050a1ac29a5006b6c5b9f28773fdf36274af8365
products:
  - Insurance
---

# Plan Benefits Attribute

Represents details of the plan benefits attributes for an Insurance Policy Coverage.

## JSON Example


```nolang
{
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
        }
  ]
}
```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`attributeDefinitionId`|String|ID of the Attribute Definition.|63.0|
|`name`|String|Name of the attribute.|63.0|
|`value`|String|Value of the attribute.|63.0|
|`sequence`|Integer|Sequence field of the product classification attribute or product attribute definition.|63.0|
|`keyHidden`|Boolean|IsHidden field of the Product classification attribute or Product attribute definition.|63.0|
|`dataType`|String|Data type of the Attribute Definition.|63.0|

