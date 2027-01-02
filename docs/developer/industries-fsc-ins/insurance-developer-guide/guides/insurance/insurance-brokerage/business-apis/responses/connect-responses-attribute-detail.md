---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44c97bf61a66a6559dee8512ab279f6d284f219e5683aad40f3e02cc53397659
title: Attribute Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-attribute-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-attribute-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0eb524c24174749ef0b3776e5f24ab520f21c79d93dde1853ccd0f9f39970bf3
products:
  - Insurance
---

# Attribute Detail

Output representation of product attribute details.

## JSON Example

This request shows a sample success response.


```nolang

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

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributeDefinitionId`|String|ID of the attribute definition.|Small, 63.0|63.0|
|`attributePicklistValueId`|String|ID of the attribute picklist value.|Small, 63.0|63.0|
|`dataType`|String|Data type of attribute, such as Percentage.|Small, 63.0|63.0|
|`id`|String|ID of the product.|Small, 63.0|63.0|
|`isActive`|Boolean|Indicates whether the attribute is active (`true`) or not (`false`).|Small, 63.0|63.0|
|`keyHidden`|Boolean|Indicates whether the attribute key is hidden (`true`) or (`not`).|Small, 63.0|63.0|
|`label`|String|Label of the attribute.|Small, 63.0|63.0|
|`name`|String|Name of the attribute.|Small, 63.0|63.0|
|`picklistValues`|[Attribute Picklist Value](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-attribute-picklist-value.md)[]|List of picklist values.|Small, 63.0|63.0|
|`sequence`|Integer|Sequence of attribute.|Small, 63.0|63.0|
|`value`|String|Value of attribute.|Small, 63.0|63.0|

