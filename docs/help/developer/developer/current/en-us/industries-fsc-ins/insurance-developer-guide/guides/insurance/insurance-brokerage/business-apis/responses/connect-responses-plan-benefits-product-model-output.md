---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79317517a88000987ff558ae0f9e301e50e33a775580c0ac7b54957e4b9a3f38
title: Plan Benefits Product Model Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-plan-benefits-product-model-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-plan-benefits-product-model-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17be9cfc915014a38681945d1d19f214a645f17896d49caa362a656aa699ec5e
products:
  - Insurance
---

# Plan Benefits Product Model Details

Output representation of the product model details and associated product components.

## JSON Example

This example shows a sample success response.


```nolang
{
    "isSuccess":true,
    "errors":[],
    "productId": "01tSG0000013itZYAQ",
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

This request shows a sample error response.


```nolang
{
    "isSuccess":false,
    "errors" : [
        {
            "code":INVALID_INPUT,
            "message": "Specify a valid coverageId."
        }
    ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefits`|[Product](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-product.md)[]|List of the product component groups and associated attributes.|Small, 63.0|63.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)[]|List of errors during the processing of the API request.|Small, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 63.0|63.0|
|`productId`|String|ID of the product for which the benefits are fetched.|Small, 63.0|63.0|

