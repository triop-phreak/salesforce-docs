---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95f36b8faa15089d55988a89f91ebe682e89494a64ecc9295fa6ebd6aee75e33
title: Product
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-product.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bb75f68cd8f29ab2a0f230cf9dea41321a61d64a141205dec208248af109903
products:
  - Insurance
---

# Product

Output representation of product details.

## JSON Example

This example shows a sample success response.


```nolang

    "benefits": [
        {
            "id": "01tSG0000011y9dYAA",
            "name": "Annual deductible/Individual",
            "componentGroupId": "0y7SG0000000Q8zYAE",
            "componentGroupName": "General plan information",
            "componentGroupSequence": 1, #optional
            "sequence": 1, #optional
            "attributes": [
                {
                    "id": "0tjSG0000001embYAA",
                    "sequence": 1, #optional
                    "name": "Copay",
                    "label": "Copay Currency", #optional
                    "dataType": "CURRENCY",
                    "keyHidden":false,
                    "isActive": true
                },
                {
                    "id": "0tjSG0000001eoDYAQ",
                    "sequence": 1,
                    "name": "Coinsurance",
                    "label": "Coinsurance Percentage",
                    "dataType": "PERCENTAGE",
                    "keyHidden":false,
                    "isActive": true
                }
            ]
        }
    ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributes`|[Attribute Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-attribute-detail.md)[]|List of attributes.|Small, 63.0|63.0|
|`componentGroupId`|String|ID of the component group.|Small, 63.0|63.0|
|`componentGroupName`|String|Name of the component group.|Small, 63.0|63.0|
|`componentGroupSequence`|Integer|Sequence of the component group.|Small, 63.0|63.0|
|`id`|String|ID of the product.|Small, 63.0|63.0|
|`name`|String|Name of the product.|Small, 63.0|63.0|
|`sequence`|Integer|Sequence of the product.|Small, 63.0|63.0|

