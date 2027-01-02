---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bb8f32d773ac07486aac5280258fabf147766ee140a1debf3133d759625c2f8
title: Plan Benefits Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-benefits-attributes-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-benefits-attributes-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed4f53878233b1910157b7dc8b683686c54568995c76c3e52d20c4369d1ff919
products:
  - Insurance
---

# Plan Benefits Attributes

Output representation details of the benefits attributes for an insurance policy coverage plan.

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

```

## Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`attributeDefinitionId`|String|Indicates whether the request is successful`(true)`or not`(false)`.|63.0|
|`dataType`|String|Datatype of the Attribute Definition.|63.0|
|`keyHidden`|String|`IsHidden` field of the Product classification attribute or Product attribute definition.|63.0|
|`name`|String|Type of tier of the network.|63.0|
|`sequence`|String|Sequence field of the Product classification attribute or Product attribute definition.|63.0|
|`value`|String|ID of the product.|63.0|

