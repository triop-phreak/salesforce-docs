---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25f5992512b9c86d6b2ff3b0116710bb4573c46fd2296d91982e543c45252e15
title: Extraction Context Attribute Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-extraction-context-attribute-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-extraction-context-attribute-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ede34c88325d1731968df59cbddd92eec6c60e69a5c3885242b7adf45b0cf562
products:
  - Salesforce Contracts
---

# Extraction Context Attribute Mapping Input

Input representation of attribute mappings used in the extraction context.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attribute​Id`|String|ID of the context attribute mapping required for update.|Required|61.0|
|`description`|String|Description of what the attribute maps to.|Optional|61.0|

## JSON Example


```nolang
{
  "contextAttributeMapping": [
    {
      "attributeId": "11nxx000001hOozAAE",
      "description": "extract startDate from the document"
    },
    {
      "attributeId": "11nxx000001hOozAAV",
      "description": "extract startDate from the document"
    },
    {
      "attributeId": "11nxx000001hOozAAR",
      "description": "extract startDate from the document"
    }
  ]
}
```

